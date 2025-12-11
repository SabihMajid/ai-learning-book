# RAG Chatbot for Robotics Textbook

This project implements a Retrieval-Augmented Generation (RAG) chatbot for a robotics textbook, enabling students to ask questions about the content and receive AI-powered responses based on the textbook material.

## Architecture

The system consists of:
- **Frontend**: Next.js application with text selection and chat interface
- **Backend API**: FastAPI application implementing RAG pipeline
- **Vector Database**: Qdrant for storing document embeddings
- **AI Services**: Google's Gemini and Embedding API for embeddings and response generation

## Components

### RAG Pipeline
1. **Document Processing**: Parses Markdown files from the docs/ directory
2. **Embedding Generation**: Creates vector representations using Google's embedding API
3. **Vector Storage**: Stores embeddings in Qdrant vector database
4. **Similarity Search**: Finds relevant content based on user queries
5. **Response Generation**: Creates contextual responses using Google's Gemini

### Text Selection Feature
- Floating "Ask AI" button appears when text is selected
- Integration with RAGDock for context-aware queries
- Position tracking for optimal UI placement

## Setup

### Prerequisites
- Python 3.8+
- Node.js 16+
- Docker (for Qdrant)

### Backend Setup
1. Navigate to the chatbot directory:
   ```bash
   cd chatbot
   ```

2. Create a virtual environment:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create your environment file:
   ```bash
   cp .env.example .env
   ```
   Update the .env file with your Google API key

5. Start Qdrant with Docker:
   ```bash
   docker run -d --name qdrant -p 6333:6333 -p 6334:6334 qdrant/qdrant
   ```

6. Start the API server:
   ```bash
   cd app
   uvicorn main:app --reload
   ```

### Frontend Setup
1. Install Node dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

### Indexing Documents
To index the textbook content into the vector database:

1. Run the indexing script:
   ```bash
   cd chatbot
   python start_services.py --index
   ```

This will process all Markdown files in the docs/ directory and store them in the vector database.

## API Endpoints

- `POST /api/chat` - Main chat endpoint with RAG capabilities
- `POST /api/rag` - Direct RAG search endpoint
- `POST /api/index` - Document indexing endpoint
- `GET /api/health` - Health check endpoint

## Environment Variables

- `GOOGLE_API_KEY` - Your Google API key
- `QDRANT_URL` - Qdrant instance URL (optional, for remote instances)
- `QDRANT_API_KEY` - Qdrant API key (if using secured instance)
- `RAG_BACKEND_HOST` - Backend host for proxy (default: localhost)
- `RAG_BACKEND_PORT` - Backend port for proxy (default: 8000)

## Frontend Integration

The system is integrated with the existing Next.js application:

- Text selection in `ReadingCanvas.jsx` triggers the RAG flow
- `RAGDock.jsx` provides the chat interface
- API routes in `pages/api/` proxy requests to the backend

## Development

To run the complete system for development:

1. Start the backend (in chatbot directory):
   ```bash
   python start_services.py --index
   ```

2. Start the frontend (in main directory):
   ```bash
   npm run dev
   ```

The system will be available at http://localhost:3000

## Technologies Used

- **Frontend**: Next.js, React
- **Backend**: FastAPI, Python
- **Vector Database**: Qdrant
- **AI Services**: Google's Gemini and Embedding API
- **Text Processing**: markdown, frontmatter, beautifulsoup4
- **ML Libraries**: numpy, scikit-learn