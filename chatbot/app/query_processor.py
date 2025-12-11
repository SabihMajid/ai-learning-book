import asyncio
from typing import List, Dict, Any, Tuple
from .vector_db import VectorDB
from .embedding_generator import EmbeddingGenerator
from .document_processor import DocumentChunk
import numpy as np
from sklearn.metrics.pairwise import cosine_similarity
import re

class QueryProcessor:
    """
    Processes user queries, generates embeddings, performs similarity search,
    and returns relevant context for response generation.
    """
    
    def __init__(self, vector_db: VectorDB, embedding_generator: EmbeddingGenerator):
        self.vector_db = vector_db
        self.embedding_generator = embedding_generator
        
        # Configuration
        self.top_k = 5  # Number of similar chunks to retrieve
        self.min_similarity = 0.3  # Minimum similarity threshold
        self.max_context_length = 3000  # Maximum context length in characters
    
    async def process_query(self, user_query: str, top_k: int = None) -> Dict[str, Any]:
        """
        Process a user query and return relevant context.
        """
        if top_k is None:
            top_k = self.top_k
        
        # Generate embedding for the query
        query_embedding = await self.embedding_generator.generate_embedding(user_query)
        
        # Perform similarity search
        search_results = self.vector_db.search(query_embedding, top_k=top_k)
        
        # Filter results based on similarity threshold
        filtered_results = self._filter_by_similarity(search_results)
        
        # Rank results and prepare context
        context_chunks = self._prepare_context(filtered_results)
        
        # Create response
        response = {
            "query": user_query,
            "results_count": len(filtered_results),
            "retrieved_chunks": context_chunks,
            "context_text": self._combine_context(context_chunks),
            "raw_search_results": filtered_results
        }
        
        return response
    
    def _filter_by_similarity(self, search_results: List[Dict]) -> List[Dict]:
        """
        Filter search results based on minimum similarity threshold.
        """
        filtered = []
        
        for result in search_results:
            if result['score'] >= self.min_similarity:
                filtered.append(result)
        
        return filtered
    
    def _prepare_context(self, search_results: List[Dict]) -> List[Dict[str, Any]]:
        """
        Prepare context chunks with proper formatting.
        """
        context_chunks = []
        
        for result in search_results:
            chunk_info = {
                "text": result['text'][:500],  # Limit text preview
                "full_text": result['text'],
                "score": result['score'],
                "source": result.get('metadata', {}).get('source', 'Unknown'),
                "file_name": result.get('metadata', {}).get('file_name', 'Unknown'),
                "section": result.get('metadata', {}).get('title', 'Unknown'),
                "id": result['id']
            }
            context_chunks.append(chunk_info)
        
        return context_chunks
    
    def _combine_context(self, context_chunks: List[Dict]) -> str:
        """
        Combine context chunks into a single context string.
        """
        combined_context = []
        total_length = 0
        
        for chunk in context_chunks:
            chunk_text = chunk['full_text']
            
            # Check if adding this chunk would exceed max length
            if total_length + len(chunk_text) > self.max_context_length:
                # Truncate if necessary
                remaining_space = self.max_context_length - total_length
                if remaining_space > 0:
                    truncated_chunk = chunk_text[:remaining_space]
                    combined_context.append(truncated_chunk)
                break
            else:
                combined_context.append(chunk_text)
                total_length += len(chunk_text)
        
        return "\n\n".join(combined_context)
    
    def re_rank_results(self, query: str, search_results: List[Dict]) -> List[Dict]:
        """
        Re-rank search results based on semantic similarity to the query.
        """
        if not search_results:
            return []
        
        # Generate embedding for the query
        query_embedding = self.embedding_generator.generate_embedding_sync(query)
        
        # Calculate semantic similarity for each result
        for result in search_results:
            text_embedding = self.embedding_generator.generate_embedding_sync(result['text'])
            similarity = self.embedding_generator.cosine_similarity(query_embedding, text_embedding)
            result['semantic_similarity'] = similarity
            # Update the score to include semantic similarity
            result['score'] = (result['score'] + similarity) / 2  # Average of vector similarity and semantic similarity
        
        # Sort by updated score
        sorted_results = sorted(search_results, key=lambda x: x['score'], reverse=True)
        
        return sorted_results
    
    async def process_query_with_reranking(self, user_query: str, top_k: int = None) -> Dict[str, Any]:
        """
        Process a user query with re-ranking for better relevance.
        """
        if top_k is None:
            top_k = self.top_k
        
        # Generate embedding for the query
        query_embedding = await self.embedding_generator.generate_embedding(user_query)
        
        # Perform similarity search
        search_results = self.vector_db.search(query_embedding, top_k=top_k*2)  # Get more results for re-ranking
        
        # Re-rank results
        reranked_results = self.re_rank_results(user_query, search_results)
        
        # Filter results based on similarity threshold
        filtered_results = self._filter_by_similarity(reranked_results)
        
        # Take top-k after re-ranking and filtering
        final_results = filtered_results[:top_k]
        
        # Rank results and prepare context
        context_chunks = self._prepare_context(final_results)
        
        # Create response
        response = {
            "query": user_query,
            "results_count": len(final_results),
            "retrieved_chunks": context_chunks,
            "context_text": self._combine_context(context_chunks),
            "raw_search_results": final_results
        }
        
        return response
    
    def get_context_summary(self, query: str, top_k: int = 3) -> Dict[str, Any]:
        """
        Get a summary of the context retrieval process.
        """
        # Generate embedding for the query
        query_embedding = self.embedding_generator.generate_embedding_sync(query)
        
        # Perform similarity search
        search_results = self.vector_db.search(query_embedding, top_k=top_k*2)
        
        # Re-rank results
        reranked_results = self.re_rank_results(query, search_results)
        
        # Filter and take top-k
        filtered_results = self._filter_by_similarity(reranked_results)
        final_results = filtered_results[:top_k]
        
        # Create summary
        summary = {
            "query": query,
            "total_results_found": len(search_results),
            "after_reranking": len(reranked_results),
            "after_filtering": len(filtered_results),
            "final_results_count": len(final_results),
            "top_matches": [
                {
                    "source": result.get('metadata', {}).get('source', 'Unknown'),
                    "file_name": result.get('metadata', {}).get('file_name', 'Unknown'),
                    "score": result['score'],
                    "semantic_similarity": result.get('semantic_similarity', 0),
                    "text_preview": result['text'][:200] + "..."
                }
                for result in final_results
            ]
        }
        
        return summary
    
    async def find_relevant_chunks_for_text(self, text: str) -> List[Dict]:
        """
        Find relevant chunks for a given text (useful for text selection feature).
        """
        # Generate embedding for the text
        text_embedding = await self.embedding_generator.generate_embedding(text)
        
        # Perform similarity search
        search_results = self.vector_db.search(text_embedding, top_k=self.top_k)
        
        # Filter by similarity
        filtered_results = self._filter_by_similarity(search_results)
        
        return filtered_results


class QueryEnhancer:
    """
    Enhances queries by expanding keywords and improving search effectiveness.
    """
    
    def __init__(self):
        # Common robotics and AI terminology for query expansion
        self.terminology_map = {
            'robot': ['robotics', 'robot', 'agents', 'autonomous'],
            'ai': ['artificial intelligence', 'AI', 'machine learning', 'neural networks'],
            'physical ai': ['embodied intelligence', 'physical AI', 'robotic intelligence'],
            'humanoid': ['humanoid robot', 'bipedal', 'human-like', 'humanoid robotics'],
            'ros': ['ROS', 'Robot Operating System', 'ros2', 'ros 2'],
            'navigation': ['path planning', 'motion planning', 'wayfinding', 'locomotion'],
            'manipulation': ['grasping', 'manipulator', 'dexterity', 'handling'],
            'simulation': ['gazebo', 'isaac sim', 'unity', 'virtual environment'],
            'control': ['controller', 'feedback', 'regulation', 'actuation'],
            'sensors': ['perception', 'lidar', 'camera', 'imu', 'force sensor'],
        }
    
    def expand_query(self, query: str) -> str:
        """
        Expand query with related terms for better retrieval.
        """
        expanded_query = query.lower()
        
        # Expand terminology
        for term, expansions in self.terminology_map.items():
            for expansion in expansions:
                if term in expanded_query:
                    expanded_query += " " + " ".join(expansions)
                    break
        
        return expanded_query
    
    def extract_keywords(self, query: str) -> List[str]:
        """
        Extract important keywords from a query.
        """
        # Remove common stop words and extract keywords
        stop_words = {
            'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 
            'of', 'with', 'by', 'is', 'are', 'was', 'were', 'be', 'been', 'have', 
            'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should'
        }
        
        # Extract words and filter stop words
        words = re.findall(r'\b\w+\b', query.lower())
        keywords = [word for word in words if word not in stop_words and len(word) > 2]
        
        return keywords


# Example usage
if __name__ == "__main__":
    import time
    
    # This example requires actual VectorDB and EmbeddingGenerator instances
    # For testing purposes, we'll show the expected structure
    
    print("Query processor example")
    
    # The full implementation would connect to real vector db and embedding generator
    # query_processor = QueryProcessor(vector_db, embedding_generator)
    # results = await query_processor.process_query("How does ROS 2 work?")
    
    # Show example structure
    example_result = {
        "query": "How does ROS 2 work?",
        "results_count": 3,
        "retrieved_chunks": [
            {
                "text": "ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software...",
                "score": 0.85,
                "source": "docs/ros2_fundamentals.md",
                "file_name": "ros2_fundamentals.md",
                "section": "Introduction to ROS 2"
            }
        ],
        "context_text": "ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software...",
        "raw_search_results": [
            {
                "id": "ros2_fundamentals_1",
                "text": "ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software...",
                "metadata": {
                    "source": "docs/ros2_fundamentals.md",
                    "file_name": "ros2_fundamentals.md"
                },
                "score": 0.85
            }
        ]
    }
    
    print("Example query processing result:")
    print(f"Query: {example_result['query']}")
    print(f"Found {example_result['results_count']} relevant chunks")
    print(f"Context preview: {example_result['context_text'][:100]}...")