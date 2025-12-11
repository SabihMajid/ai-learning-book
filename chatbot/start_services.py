#!/usr/bin/env python3
"""
Script to start the RAG chatbot services
"""

import os
import sys
import subprocess
import signal
import time
import argparse
from pathlib import Path

def check_dependencies():
    """Check if required dependencies are installed"""
    try:
        import openai
        import qdrant_client
        import fastapi
        import uvicorn
        print("[SUCCESS] All required dependencies are installed")
        return True
    except ImportError as e:
        print(f"[FAILED] Missing dependency: {e}")
        print("Please install dependencies using: pip install -r requirements.txt")
        return False

def start_qdrant_docker():
    """Start Qdrant using Docker"""
    try:
        # Check if Docker is available
        result = subprocess.run(["docker", "--version"], capture_output=True, text=True)
        if result.returncode != 0:
            print("[WARNING]  Docker is not installed or not available in PATH")
            print("   Using in-memory vector store instead of Qdrant")
            return False

        # Check if Qdrant container is already running
        result = subprocess.run(
            ["docker", "ps", "--filter", "name=qdrant", "--format", "{{.Names}}"],
            capture_output=True, text=True
        )

        if "qdrant" in result.stdout:
            print("[SUCCESS] Qdrant container is already running")
            return True

        # Check if Qdrant image exists, pull if not
        result = subprocess.run(
            ["docker", "images", "qdrant/qdrant", "-q"],
            capture_output=True, text=True
        )

        if not result.stdout.strip():
            print("Pulling Qdrant Docker image...")
            subprocess_result = subprocess.run(["docker", "pull", "qdrant/qdrant"])
            if subprocess_result.returncode != 0:
                print("[WARNING]  Failed to pull Qdrant image, using in-memory store")
                return False

        # Start Qdrant container
        print("Starting Qdrant container...")
        subprocess.Popen([
            "docker", "run", "-d",
            "--name", "qdrant",
            "-p", "6333:6333",
            "-p", "6334:6334",
            "--ulimit", "nofile=262144:262144",
            "qdrant/qdrant"
        ])

        # Wait for Qdrant to be ready
        print("Waiting for Qdrant to start...")
        for i in range(30):  # Wait up to 30 seconds
            try:
                import requests
                response = requests.get("http://localhost:6333/health", timeout=1)
                if response.status_code == 200:
                    print("[SUCCESS] Qdrant is ready!")
                    return True
            except:
                pass
            time.sleep(1)

        print("[WARNING]  Qdrant failed to start, using in-memory store")
        return False

    except subprocess.CalledProcessError as e:
        print(f"[WARNING]  Error with Docker: {e}, using in-memory store")
        return False
    except Exception as e:
        print(f"[WARNING]  Error: {e}, using in-memory store")
        return False

def start_api_service():
    """Start the FastAPI service"""
    try:
        # Change to the app directory
        app_dir = Path(__file__).parent / "app"
        
        # Start the API with uvicorn
        process = subprocess.Popen([
            sys.executable, "-m", "uvicorn", 
            "main:app", 
            "--host", "0.0.0.0", 
            "--port", "8000",
            "--reload"  # Enable auto-reload for development
        ], cwd=app_dir)
        
        print("[SUCCESS] API service started on http://localhost:8000")
        return process
    except Exception as e:
        print(f"[FAILED] Error starting API service: {e}")
        return None

def index_documents():
    """Index documents in the vector database"""
    try:
        import sys
        import os
        # Add the chatbot directory to Python path to resolve imports
        sys.path.insert(0, os.path.join(os.path.dirname(__file__)))

        from app.document_processor import DocumentProcessor
        from app.vector_db import VectorDB
        from app.embedding_generator import EmbeddingGenerator
        import asyncio

        print("Starting document indexing...")

        # Initialize components with the correct path for chapters
        processor = DocumentProcessor(docs_path="C:/Users/Sabhi Irfan/Book/content/chapters")
        vector_db = VectorDB()
        embedding_generator = EmbeddingGenerator()

        # Process all documents
        print("Processing documents...")
        chunks = processor.process_all_documents()

        if not chunks:
            print("No documents found to index")
            return True

        print(f"Processing {len(chunks)} chunks...")

        # Generate embeddings one by one (Google's API doesn't support batch embeddings same way as OpenAI)
        texts = [chunk.text for chunk in chunks]
        print("Generating embeddings (this may take a while)...")

        all_embeddings = []
        for i, text in enumerate(texts):
            try:
                embedding = embedding_generator.generate_embedding_sync(text)
                all_embeddings.append(embedding)
                if (i + 1) % 10 == 0:  # Progress indicator
                    print(f"Processed {i + 1}/{len(texts)} embeddings...")
            except Exception as e:
                print(f"Error generating embedding for chunk {i}: {e}")
                # Add a zero embedding as fallback
                all_embeddings.append([0.0] * embedding_generator.embedding_dim)

        # Update chunks with embeddings
        for i, embedding in enumerate(all_embeddings):
            chunks[i].embedding = embedding

        print(f"Generated embeddings for {len(all_embeddings)} chunks")

        # Store in vector database
        print("Storing in vector database...")
        success = vector_db.store_chunks(chunks)

        if success:
            print(f"[SUCCESS] Successfully indexed {len(chunks)} document chunks")
            info = vector_db.get_collection_info()
            print(f"Collection info: {info}")
            return True
        else:
            print("[FAILED] Failed to store chunks in vector database")
            return False

    except Exception as e:
        print(f"[FAILED] Error indexing documents: {e}")
        import traceback
        traceback.print_exc()
        return False

def main():
    parser = argparse.ArgumentParser(description="Start RAG Chatbot Services")
    parser.add_argument("--no-qdrant", action="store_true", help="Skip starting Qdrant")
    parser.add_argument("--no-api", action="store_true", help="Skip starting API")
    parser.add_argument("--index", action="store_true", help="Index documents after starting services")
    parser.add_argument("--port", type=int, default=8000, help="API port (default: 8000)")
    
    args = parser.parse_args()
    
    print("Starting RAG Chatbot Services...")
    
    # Check dependencies
    if not check_dependencies():
        return
    
    # Set API port
    os.environ["API_PORT"] = str(args.port)
    
    # Start Qdrant
    qdrant_process = None
    if not args.no_qdrant:
        if not start_qdrant_docker():
            print("Failed to start Qdrant. Exiting...")
            return
    
    # Start API
    api_process = None
    if not args.no_api:
        api_process = start_api_service()
        if not api_process:
            print("Failed to start API service. Exiting...")
            return
    
    # Index documents if requested
    if args.index:
        print("\n" + "="*50)
        print("Indexing documents...")
        print("="*50)
        if not index_documents():
            print("Document indexing failed, but services are still running.")
        else:
            print("Document indexing completed successfully!")
    
    print("\n" + "="*50)
    print("Services are running:")
    if not args.no_qdrant:
        print("  • Qdrant: http://localhost:6333")
    if not args.no_api:
        print(f"  • API: http://localhost:{args.port}")
    print("  • API Docs: http://localhost:{args.port}/docs")
    print("="*50)
    print("\nPress Ctrl+C to stop all services")
    
    # Keep the script running
    try:
        if api_process:
            api_process.wait()
        else:
            # If we're not running the API, just wait for Ctrl+C
            while True:
                time.sleep(1)
    except KeyboardInterrupt:
        print("\n\nStopping services...")
        
        # Terminate processes
        if api_process:
            api_process.terminate()
            try:
                api_process.wait(timeout=5)
            except subprocess.TimeoutExpired:
                api_process.kill()
        
        # Stop Qdrant container if it was started
        if not args.no_qdrant:
            try:
                subprocess.run(["docker", "stop", "qdrant"], check=True, capture_output=True)
                subprocess.run(["docker", "rm", "qdrant"], check=True, capture_output=True)
                print("[SUCCESS] Qdrant container stopped and removed")
            except:
                print("Note: Could not stop Qdrant container (may not be running)")
        
        print("All services stopped. Goodbye! 👋")

if __name__ == "__main__":
    main()