from fastapi import APIRouter, HTTPException, Depends
from pydantic import BaseModel
from typing import List, Dict, Any, Optional
import asyncio
import uuid
from datetime import datetime

from ..vector_db import VectorDB
from ..embedding_generator import EmbeddingGenerator
from ..query_processor import QueryProcessor, QueryEnhancer
from ..response_generator import ResponseGenerator, ConversationManager

# Initialize components
vector_db = VectorDB()
embedding_generator = EmbeddingGenerator()
query_processor = QueryProcessor(vector_db, embedding_generator)
response_generator = ResponseGenerator()
conversation_manager = ConversationManager()
query_enhancer = QueryEnhancer()

router = APIRouter(prefix="/api", tags=["chat"])

# Request/Response models
class ChatRequest(BaseModel):
    message: str
    session_id: Optional[str] = None
    selected_text: Optional[str] = None
    top_k: Optional[int] = 5

class ChatResponse(BaseModel):
    response: str
    session_id: str
    query: str
    retrieved_chunks: List[Dict[str, Any]]
    timestamp: datetime

class RAGRequest(BaseModel):
    query: str
    top_k: Optional[int] = 5
    include_metadata: Optional[bool] = True

class RAGResponse(BaseModel):
    query: str
    results: List[Dict[str, Any]]
    count: int
    timestamp: datetime

class IndexRequest(BaseModel):
    docs_path: Optional[str] = "C:/Users/Sabhi Irfan/Book/docs"

@router.post("/chat", response_model=ChatResponse)
async def chat_endpoint(request: ChatRequest):
    """
    Main chat endpoint that processes user queries using RAG.
    """
    try:
        # Generate session ID if not provided
        session_id = request.session_id or str(uuid.uuid4())
        
        # Add user message to conversation history
        conversation_manager.add_message(session_id, "user", request.message)
        
        # Get conversation history
        history = conversation_manager.get_history(session_id)
        
        # Process query with RAG
        if request.selected_text:
            # Process query about selected text
            results = await query_processor.process_query_with_reranking(
                request.selected_text, 
                top_k=request.top_k
            )
        else:
            # Process general query
            results = await query_processor.process_query_with_reranking(
                request.message, 
                top_k=request.top_k
            )
        
        # Generate response using context
        response_text = await response_generator.generate_response(
            user_query=request.message,
            context_chunks=results["retrieved_chunks"],
            conversation_history=history[:-1],  # Exclude current user message
            selected_text=request.selected_text
        )
        
        # Add assistant response to conversation history
        conversation_manager.add_message(session_id, "assistant", response_text)
        
        # Prepare response
        response = ChatResponse(
            response=response_text,
            session_id=session_id,
            query=request.message,
            retrieved_chunks=results["retrieved_chunks"],
            timestamp=datetime.now()
        )
        
        return response
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing chat request: {str(e)}")

@router.post("/rag", response_model=RAGResponse)
async def rag_search_endpoint(request: RAGRequest):
    """
    RAG search endpoint that returns relevant document chunks for a query.
    """
    try:
        # Process query with re-ranking
        results = await query_processor.process_query_with_reranking(
            request.query,
            top_k=request.top_k
        )
        
        # Prepare response
        response = RAGResponse(
            query=request.query,
            results=results["retrieved_chunks"] if request.include_metadata else [
                {"text": chunk["text"], "score": chunk["score"]} 
                for chunk in results["retrieved_chunks"]
            ],
            count=len(results["retrieved_chunks"]),
            timestamp=datetime.now()
        )
        
        return response
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing RAG search: {str(e)}")

@router.post("/index")
async def index_documents_endpoint(request: IndexRequest):
    """
    Endpoint to index documents from the specified path.
    """
    try:
        from ..document_processor import DocumentProcessor
        
        # Initialize document processor
        processor = DocumentProcessor(docs_path=request.docs_path)
        
        # Process all documents
        chunks = processor.process_all_documents()
        
        # Generate embeddings for chunks
        texts = [chunk.text for chunk in chunks]
        print(f"Generating embeddings for {len(texts)} chunks...")
        
        # Process in batches to respect API limits
        batch_size = 100
        all_embeddings = []
        
        for i in range(0, len(texts), batch_size):
            batch = texts[i:i + batch_size]
            batch_embeddings = await embedding_generator.generate_embeddings_batch(batch)
            all_embeddings.extend(batch_embeddings)
            
            # Update chunk embeddings
            for j, embedding in enumerate(batch_embeddings):
                chunks[i + j].embedding = embedding
        
        print(f"Successfully generated embeddings for {len(all_embeddings)} chunks")
        
        # Store in vector database (this will delete existing collection)
        vector_db.delete_collection()  # Clear existing data
        success = vector_db.store_chunks(chunks)
        
        if success:
            return {
                "message": f"Successfully indexed {len(chunks)} document chunks",
                "chunks_indexed": len(chunks),
                "collection_info": vector_db.get_collection_info()
            }
        else:
            raise HTTPException(status_code=500, detail="Failed to store chunks in vector database")
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error indexing documents: {str(e)}")

@router.get("/health")
async def health_check():
    """
    Health check endpoint.
    """
    try:
        # Test vector database connection
        info = vector_db.get_collection_info()
        
        return {
            "status": "healthy",
            "vector_db": info,
            "timestamp": datetime.now()
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Health check failed: {str(e)}")

@router.get("/sessions/{session_id}")
async def get_session_history(session_id: str):
    """
    Get conversation history for a specific session.
    """
    try:
        history = conversation_manager.get_history(session_id)
        return {
            "session_id": session_id,
            "history": history,
            "message_count": len(history)
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error retrieving session: {str(e)}")

@router.delete("/sessions/{session_id}")
async def clear_session_history(session_id: str):
    """
    Clear conversation history for a specific session.
    """
    try:
        conversation_manager.clear_history(session_id)
        return {
            "message": f"Session {session_id} cleared",
            "session_id": session_id
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error clearing session: {str(e)}")