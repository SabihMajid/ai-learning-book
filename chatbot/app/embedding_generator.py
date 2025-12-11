import asyncio
import numpy as np
from typing import List, Union
import os
from dotenv import load_dotenv
import google.generativeai as genai

# Load environment variables
load_dotenv()

class EmbeddingGenerator:
    """
    Generates embeddings for text using Google's embedding model.
    """

    def __init__(self, api_key: str = None):
        """
        Initialize the embedding generator with Google API key.
        """
        if api_key:
            self.api_key = api_key
        elif os.getenv("GOOGLE_API_KEY"):
            self.api_key = os.getenv("GOOGLE_API_KEY")
        else:
            raise ValueError("Google API key must be provided either directly or via GOOGLE_API_KEY environment variable")

        # Configure the Google API
        genai.configure(api_key=self.api_key)

        # Google embeddings have 768 dimensions for the text-embedding-004 model
        self.embedding_dim = 768

    async def generate_embedding(self, text: str) -> List[float]:
        """
        Generate embedding for a single text.
        """
        # Truncate text if it's too long (Google has limits)
        if len(text) > 2048:  # Google's limit is typically smaller
            text = text[:2048]

        try:
            result = genai.embed_content(
                model="models/embedding-001",
                content=text,
                task_type="retrieval_document"
            )
            embedding = result['embedding']
            return embedding

        except Exception as e:
            print(f"Error generating embedding: {str(e)}")
            raise

    async def generate_embeddings_batch(self, texts: List[str]) -> List[List[float]]:
        """
        Generate embeddings for a batch of texts.
        """
        embeddings = []

        for text in texts:
            # Truncate long texts
            if len(text) > 2048:
                text = text[:2048]

            try:
                result = genai.embed_content(
                    model="models/embedding-001",
                    content=text,
                    task_type="retrieval_document"
                )
                embedding = result['embedding']
                embeddings.append(embedding)
            except Exception as e:
                print(f"Error generating embedding for text: {str(e)}")
                # Add a zero embedding as fallback
                embeddings.append([0.0] * self.embedding_dim)

        return embeddings

    def generate_embedding_sync(self, text: str) -> List[float]:
        """
        Synchronous version of embedding generation.
        """
        # Truncate text if it's too long
        if len(text) > 2048:
            text = text[:2048]

        try:
            result = genai.embed_content(
                model="models/embedding-001",
                content=text,
                task_type="retrieval_document"
            )
            return result['embedding']

        except Exception as e:
            print(f"Error generating embedding: {str(e)}")
            raise

    def cosine_similarity(self, vec1: List[float], vec2: List[float]) -> float:
        """
        Calculate cosine similarity between two embedding vectors.
        """
        # Convert to numpy arrays
        v1 = np.array(vec1)
        v2 = np.array(vec2)

        # Calculate cosine similarity
        similarity = np.dot(v1, v2) / (np.linalg.norm(v1) * np.linalg.norm(v2))

        return float(similarity)

    def get_token_count(self, text: str) -> int:
        """
        Estimate the number of tokens in the text.
        """
        # Rough estimation for Google: ~4 characters per token
        return len(text) // 4


# Example usage
if __name__ == "__main__":
    import time

    # Initialize embedding generator
    try:
        generator = EmbeddingGenerator()

        # Test single embedding
        sample_text = "This is a sample text for embedding generation."
        start_time = time.time()
        embedding = generator.generate_embedding_sync(sample_text)
        end_time = time.time()

        print(f"Generated embedding of length {len(embedding)} in {end_time - start_time:.2f}s")
        print(f"First 5 values: {embedding[:5]}")

        # Test similarity
        sample_text2 = "Artificial intelligence is a branch of computer science."
        embedding2 = generator.generate_embedding_sync(sample_text2)
        similarity = generator.cosine_similarity(embedding, embedding2)
        print(f"Similarity between samples: {similarity:.4f}")

    except Exception as e:
        print(f"Error: {str(e)}")
        print("Make sure you have set your Google API key as an environment variable!")