import numpy as np
from typing import List, Dict, Any, Optional
from .document_processor import DocumentChunk
import faiss
import pickle
import os
from pathlib import Path

class VectorDB:
    """
    Vector database interface using FAISS for storing and retrieving document embeddings.
    This version runs without Docker/Qdrant and uses FAISS for vector similarity search.
    """
    
    def __init__(self, collection_name: str = "robotics_textbook", 
                 storage_path: str = "vector_store.pkl"):
        """
        Initialize FAISS-based vector database.
        """
        self.collection_name = collection_name
        self.storage_path = storage_path
        self.vector_size = 768  # Google embedding size
        self.vectors = []  # Store vectors
        self.metadata = []  # Store metadata
        self.id_map = {}  # Map IDs to indices
        self.current_id = 0  # For generating unique IDs
        
        # Initialize FAISS index
        self.index = faiss.IndexFlatIP(self.vector_size)  # Inner product (cosine similarity after normalization)
        
        # Load existing data if available
        self.load_store()
    
    def load_store(self):
        """
        Load vector store from file if it exists.
        """
        if os.path.exists(self.storage_path):
            try:
                with open(self.storage_path, 'rb') as f:
                    data = pickle.load(f)
                    self.vectors = data['vectors']
                    self.metadata = data['metadata']
                    self.id_map = data['id_map']
                    self.current_id = data['current_id']
                
                # Rebuild FAISS index
                if self.vectors:
                    vectors_array = np.array(self.vectors).astype('float32')
                    # Normalize vectors for cosine similarity
                    faiss.normalize_L2(vectors_array)
                    self.index.add(vectors_array)
                
                print(f"Loaded {len(self.vectors)} vectors from {self.storage_path}")
            except Exception as e:
                print(f"Error loading vector store: {e}")
                # Start fresh if loading fails
                self.vectors = []
                self.metadata = []
                self.id_map = {}
                self.current_id = 0
    
    def save_store(self):
        """
        Save vector store to file.
        """
        try:
            data = {
                'vectors': self.vectors,
                'metadata': self.metadata,
                'id_map': self.id_map,
                'current_id': self.current_id
            }
            with open(self.storage_path, 'wb') as f:
                pickle.dump(data, f)
            print(f"Saved {len(self.vectors)} vectors to {self.storage_path}")
        except Exception as e:
            print(f"Error saving vector store: {e}")
    
    def store_chunks(self, chunks: List[DocumentChunk]) -> bool:
        """
        Store document chunks in the vector database.
        """
        try:
            vectors_to_add = []
            for chunk in chunks:
                # Ensure chunk has an embedding
                if chunk.embedding is None:
                    print(f"Warning: Chunk {chunk.id} has no embedding, skipping")
                    continue
                
                # Convert to numpy array and ensure correct type
                vector = np.array(chunk.embedding).astype('float32')
                
                # Normalize for cosine similarity
                faiss.normalize_L2(vector.reshape(1, -1))
                
                vectors_to_add.append(vector)
                self.vectors.append(chunk.embedding)
                self.metadata.append({
                    'id': chunk.id,
                    'text': chunk.text,
                    'metadata': chunk.metadata
                })
                self.id_map[chunk.id] = len(self.vectors) - 1
            
            # Add vectors to FAISS index if any to add
            if vectors_to_add:
                vectors_array = np.array(vectors_to_add).astype('float32')
                self.index.add(vectors_array)
            
            # Save after storing
            self.save_store()
            
            print(f"Successfully stored {len(vectors_to_add)} chunks in vector database")
            return True
            
        except Exception as e:
            print(f"Error storing chunks: {str(e)}")
            return False
    
    def search(self, query_embedding: List[float], top_k: int = 5) -> List[Dict[str, Any]]:
        """
        Search for similar chunks based on query embedding.
        """
        try:
            # Convert query to numpy array and normalize
            query_vector = np.array(query_embedding).astype('float32').reshape(1, -1)
            faiss.normalize_L2(query_vector)
            
            # Search in FAISS index
            scores, indices = self.index.search(query_vector, min(top_k, len(self.vectors)))
            
            results = []
            for i in range(len(indices[0])):
                idx = indices[0][i]
                if idx < len(self.metadata):  # Make sure index is valid
                    score = float(scores[0][i])  # Cosine similarity score
                    metadata = self.metadata[idx]
                    results.append({
                        'id': metadata['id'],
                        'text': metadata['text'],
                        'metadata': metadata['metadata'],
                        'score': score
                    })
            
            return results
            
        except Exception as e:
            print(f"Error searching: {str(e)}")
            return []
    
    def delete_collection(self) -> bool:
        """
        Delete the entire collection (clear everything).
        """
        try:
            self.vectors = []
            self.metadata = []
            self.id_map = {}
            self.current_id = 0
            self.index = faiss.IndexFlatIP(self.vector_size)  # Reset index
            
            # Remove stored file
            if os.path.exists(self.storage_path):
                os.remove(self.storage_path)
            
            print("Deleted vector database")
            return True
        except Exception as e:
            print(f"Error deleting collection: {str(e)}")
            return False
    
    def get_collection_info(self) -> Dict[str, Any]:
        """
        Get information about the collection.
        """
        return {
            "name": self.collection_name,
            "vector_size": self.vector_size,
            "count": len(self.vectors),
            "storage_path": self.storage_path
        }
    
    def update_embedding(self, chunk_id: str, new_embedding: List[float]) -> bool:
        """
        Update the embedding for a specific chunk.
        """
        if chunk_id not in self.id_map:
            return False
        
        idx = self.id_map[chunk_id]
        
        # Update the vector in our list
        self.vectors[idx] = new_embedding
        self.metadata[idx]['embedding'] = new_embedding  # Update metadata too
        
        # Rebuild the entire index (since FAISS doesn't support updating individual vectors efficiently)
        self.index = faiss.IndexFlatIP(self.vector_size)
        if self.vectors:
            vectors_array = np.array(self.vectors).astype('float32')
            faiss.normalize_L2(vectors_array)
            self.index.add(vectors_array)
        
        # Save the updated store
        self.save_store()
        return True
    
    def delete_point(self, chunk_id: str) -> bool:
        """
        Delete a specific point from the collection.
        """
        if chunk_id not in self.id_map:
            return False
        
        idx = self.id_map[chunk_id]
        
        # Remove from our lists
        del self.vectors[idx]
        del self.metadata[idx]
        
        # Rebuild id map
        self.id_map = {meta['id']: i for i, meta in enumerate(self.metadata)}
        
        # Rebuild the entire index (since FAISS doesn't support deleting individual vectors)
        self.index = faiss.IndexFlatIP(self.vector_size)
        if self.vectors:
            vectors_array = np.array(self.vectors).astype('float32')
            faiss.normalize_L2(vectors_array)
            self.index.add(vectors_array)
        
        # Save the updated store
        self.save_store()
        return True


# Example usage
if __name__ == "__main__":
    # Initialize vector database
    vector_db = VectorDB()
    
    # Get collection info
    info = vector_db.get_collection_info()
    print(f"Collection info: {info}")
    
    # Example: How to store chunks (when you have them)
    # from document_processor import DocumentProcessor
    # processor = DocumentProcessor()
    # chunks = processor.process_all_documents()
    # success = vector_db.store_chunks(chunks)
    # print(f"Storage successful: {success}")
    
    # Example: How to search (when you have embeddings)
    # sample_embedding = np.random.random(768).tolist()
    # results = vector_db.search(sample_embedding, top_k=3)
    # print(f"Search results: {len(results)}")