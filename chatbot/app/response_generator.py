import google.generativeai as genai
from typing import List, Dict, Any
import asyncio
import os
from dotenv import load_dotenv
from .query_processor import QueryProcessor

# Load environment variables
load_dotenv()

class ResponseGenerator:
    """
    Generates responses using Google's Gemini based on retrieved context and user queries.
    """

    def __init__(self, api_key: str = None, model: str = "gemini-pro"):
        """
        Initialize the response generator with Google API key.
        """
        if api_key:
            self.api_key = api_key
        elif os.getenv("GOOGLE_API_KEY"):
            self.api_key = os.getenv("GOOGLE_API_KEY")
        else:
            raise ValueError("Google API key must be provided either directly or via GOOGLE_API_KEY environment variable")

        # Configure the Google API
        genai.configure(api_key=self.api_key)

        self.model = genai.GenerativeModel(model)
        self.max_tokens = 1000
        self.temperature = 0.7
    
    async def generate_response(self,
                              user_query: str,
                              context_chunks: List[Dict[str, Any]],
                              conversation_history: List[Dict[str, str]] = None,
                              selected_text: str = None) -> str:
        """
        Generate a response based on user query, context, and optional selected text.
        """
        # Prepare the context from retrieved chunks
        context_text = self._prepare_context(context_chunks)

        # Create the full prompt with context
        if selected_text:
            # If text is selected, focus the response on that specific text
            prompt = self._create_selected_text_prompt(user_query, selected_text, context_text)
        else:
            # Standard context-based response
            prompt = self._create_contextual_prompt(user_query, context_text)

        try:
            # Generate content using Google's model
            response = self.model.generate_content(
                prompt,
                generation_config=genai.GenerationConfig(
                    max_output_tokens=self.max_tokens,
                    temperature=self.temperature
                )
            )

            return response.text.strip()

        except Exception as e:
            print(f"Error generating response: {str(e)}")
            return self._fallback_response(user_query, str(e))

    async def generate_textbook_response(self,
                              user_query: str,
                              context_chunks: List[Dict[str, Any]],
                              conversation_history: List[Dict[str, str]] = None,
                              selected_text: str = None) -> str:
        """
        Generate a response specifically optimized for textbook content with enhanced educational features.
        """
        # Prepare the context from retrieved chunks
        context_text = self._prepare_context(context_chunks)

        # Create the full prompt with enhanced textbook-specific instructions
        if selected_text:
            # If text is selected, focus the response on that specific text
            prompt = self._create_enhanced_selected_text_prompt(user_query, selected_text, context_text)
        else:
            # Standard textbook context-based response
            prompt = self._create_enhanced_contextual_prompt(user_query, context_text)

        try:
            # Generate content using Google's model
            response = self.model.generate_content(
                prompt,
                generation_config=genai.GenerationConfig(
                    max_output_tokens=self.max_tokens,
                    temperature=self.temperature
                )
            )

            return response.text.strip()

        except Exception as e:
            print(f"Error generating response: {str(e)}")
            return self._fallback_response(user_query, str(e))
    
    def _prepare_context(self, context_chunks: List[Dict[str, Any]]) -> str:
        """
        Prepare context text from retrieved chunks.
        """
        context_parts = []
        
        for i, chunk in enumerate(context_chunks):
            chunk_text = chunk['full_text'] if 'full_text' in chunk else chunk['text']
            source = chunk.get('source', 'Unknown source')
            file_name = chunk.get('file_name', 'Unknown file')
            
            context_parts.append(
                f"Context {i+1} (from {file_name}):\n{chunk_text}\n"
            )
        
        return "\n".join(context_parts)

    def _create_enhanced_contextual_prompt(self, user_query: str, context_text: str) -> str:
        """
        Create an enhanced prompt that includes context from the textbook with better educational framing.
        """
        prompt = f"""
        You are an AI tutor for a comprehensive robotics textbook. Your purpose is to provide helpful, accurate answers to questions about robotics concepts based strictly on the provided textbook content.

        Textbook Context:
        {context_text}

        User Question: {user_query}

        Instructions:
        1. Answer the user's question based ONLY on the provided context from the textbook
        2. If the context doesn't contain the information needed to answer, say so clearly and mention what type of chapter/section might contain the information
        3. When possible, reference specific chapters, sections, or pages where information is found in the context
        4. Maintain educational tone appropriate for students learning robotics
        5. Use precise technical terminology as used in the textbook content
        6. If multiple concepts are mentioned, explain their relationships as presented in the textbook
        7. For coding examples in the context, explain the code and its purpose in detail
        8. If the user's question is about a specific concept that has multiple aspects covered in different parts of the context, synthesize the information coherently
        9. When explaining algorithms, processes, or procedures, follow the same sequence and terminology as in the textbook
        10. If the context includes mathematical formulas or equations, present them clearly using proper notation
        11. Be thorough but concise, focusing on the most relevant information for the user's question

        Response:
        """

        return prompt

    def _create_enhanced_selected_text_prompt(self, user_query: str, selected_text: str, context_text: str) -> str:
        """
        Create an enhanced prompt that focuses on selected text from the page with better educational framing.
        """
        prompt = f"""
        You are an AI tutor for a robotics textbook. A user has selected specific text on the page and asked a question about it.

        Selected text from the page:
        {selected_text}

        Additional context from the textbook:
        {context_text}

        User Question about the selected text: {user_query}

        Instructions:
        1. Answer the user's question based on the selected text and additional context
        2. Focus primarily on explaining or expanding upon the selected text
        3. If the question requires information not in the provided context, say so clearly
        4. Provide specific references to where information is found when possible
        5. Keep the response educational and appropriate for the robotics textbook context
        6. Use the same technical terminology as the textbook content
        7. When explaining code examples, break down each part and explain its function
        8. If the selected text includes mathematical formulas or equations, explain their meaning and application
        9. Be concise but thorough in your response

        Response:
        """

        return prompt

    def _create_contextual_prompt(self, user_query: str, context_text: str) -> str:
        """
        Create a prompt that includes context from the textbook.
        """
        prompt = f"""
        You are an AI tutor for a robotics textbook. Your purpose is to provide helpful, accurate answers to questions about robotics concepts based strictly on the provided textbook content.

        Context from the textbook:
        {context_text}

        User Question: {user_query}

        Instructions:
        1. Answer the user's question based ONLY on the provided context
        2. If the context doesn't contain the information needed to answer, say so clearly
        3. Provide specific references to where information is found in the context when possible
        4. Keep the response helpful, educational, and appropriate for the robotics textbook context
        5. If the question is about concepts not covered in the context, explain what is known and suggest where the user might find relevant information
        6. Use the same technical terminology as the textbook content
        7. Be concise but thorough in your response

        Response:
        """
        
        return prompt
    
    def _create_selected_text_prompt(self, user_query: str, selected_text: str, context_text: str) -> str:
        """
        Create a prompt that focuses on selected text from the page.
        """
        prompt = f"""
        You are an AI tutor for a robotics textbook. A user has selected specific text on the page and asked a question about it.

        Selected text from the page:
        {selected_text}

        Additional context from the textbook:
        {context_text}

        User Question about the selected text: {user_query}

        Instructions:
        1. Answer the user's question based on the selected text and additional context
        2. Focus primarily on explaining or expanding upon the selected text
        3. If the question requires information not in the provided context, say so clearly
        4. Provide specific references to where information is found when possible
        5. Keep the response educational and appropriate for the robotics textbook context
        6. Use the same technical terminology as the textbook content
        7. Be concise but thorough in your response

        Response:
        """
        
        return prompt
    
    def _fallback_response(self, user_query: str, error: str) -> str:
        """
        Provide a fallback response when API call fails.
        """
        return f"I'm sorry, I encountered an error while processing your request about '{user_query}'. The error was: {error}. Please try again or rephrase your question."

    async def generate_streaming_response(self,
                                       user_query: str,
                                       context_chunks: List[Dict[str, Any]],
                                       conversation_history: List[Dict[str, str]] = None,
                                       selected_text: str = None):
        """
        Generate a streaming response using async generator.
        """
        # Prepare the context from retrieved chunks
        context_text = self._prepare_context(context_chunks)

        # Create the full prompt with context
        if selected_text:
            # If text is selected, focus the response on that specific text
            prompt = self._create_selected_text_prompt(user_query, selected_text, context_text)
        else:
            # Standard context-based response
            prompt = self._create_contextual_prompt(user_query, context_text)

        try:
            # Use Google's generate_content with streaming
            response = await self.model.generate_content_async(
                prompt,
                generation_config=genai.GenerationConfig(
                    max_output_tokens=self.max_tokens,
                    temperature=self.temperature
                ),
                stream=True
            )

            # Yield response chunks as they arrive
            for chunk in response:
                if chunk.text:
                    yield chunk.text
        except Exception as e:
            print(f"Error generating streaming response: {str(e)}")
            yield f"I'm sorry, I encountered an error while processing your request. Please try again."
    
    async def validate_response_quality(self, response: str, context_chunks: List[Dict[str, Any]]) -> Dict[str, float]:
        """
        Validate the quality of the response against the provided context.
        This is a simplified implementation - in production, you'd use more sophisticated validation.
        """
        # Simple validation metrics
        context_texts = [chunk['full_text'] if 'full_text' in chunk else chunk['text'] for chunk in context_chunks]
        context_text_combined = " ".join(context_texts).lower()
        response_lower = response.lower()
        
        # Calculate how much of the response is supported by context
        response_words = set(response_lower.split())
        context_words = set(context_text_combined.split())
        
        # Jaccard similarity between response and context
        intersection = response_words.intersection(context_words)
        union = response_words.union(context_words)
        jaccard_similarity = len(intersection) / len(union) if union else 0
        
        # How many context phrases appear in response
        phrase_overlap = 0
        for chunk_text in context_texts:
            if len(chunk_text) > 10:  # Only check substantial text
                # Check for phrase overlap
                chunk_words = chunk_text.split()
                for i in range(len(chunk_words) - 2):  # Check 3-word phrases
                    phrase = " ".join(chunk_words[i:i+3]).lower()
                    if phrase in response_lower:
                        phrase_overlap += 1
        
        return {
            "jaccard_similarity": jaccard_similarity,
            "phrase_overlap_count": phrase_overlap,
            "response_length": len(response),
            "context_coverage_estimate": min(1.0, phrase_overlap / max(1, len(context_texts)))
        }


class ConversationManager:
    """
    Manages conversation state and history for the chatbot.
    """
    
    def __init__(self, max_history: int = 10):
        self.max_history = max_history
        self.conversations = {}
    
    def add_message(self, session_id: str, role: str, content: str):
        """
        Add a message to a conversation session.
        """
        if session_id not in self.conversations:
            self.conversations[session_id] = []
        
        self.conversations[session_id].append({
            "role": role,
            "content": content
        })
        
        # Truncate history if too long
        if len(self.conversations[session_id]) > self.max_history:
            # Keep the first message (system prompt) and the most recent messages
            first_message = self.conversations[session_id][0] if self.conversations[session_id] else None
            recent_messages = self.conversations[session_id][-self.max_history+1:]
            
            if first_message and first_message['role'] == 'system':
                self.conversations[session_id] = [first_message] + recent_messages
            else:
                self.conversations[session_id] = recent_messages
    
    def get_history(self, session_id: str) -> List[Dict[str, str]]:
        """
        Get conversation history for a session.
        """
        return self.conversations.get(session_id, [])
    
    def clear_history(self, session_id: str):
        """
        Clear conversation history for a session.
        """
        if session_id in self.conversations:
            del self.conversations[session_id]
    
    def get_session_count(self) -> int:
        """
        Get the number of active sessions.
        """
        return len(self.conversations)


# Example usage
if __name__ == "__main__":
    import time
    
    # Example of how the response generator would be used
    print("Response Generator Example")
    
    # Create example context
    example_chunks = [
        {
            "text": "ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software. It is a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.",
            "full_text": "ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software. It is a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms. ROS 2 addresses the limitations of ROS 1 by providing improved security, real-time capabilities, and better support for commercial applications.",
            "source": "docs/ros2_fundamentals.md",
            "file_name": "ros2_fundamentals.md",
            "score": 0.85
        }
    ]
    
    # The full implementation would use a real OpenAI API key
    # response_generator = ResponseGenerator()
    # response = await response_generator.generate_response("What is ROS 2?", example_chunks)
    
    # Show expected structure
    example_response = """
    ROS 2 (Robot Operating System 2) is a flexible framework for writing robot software. It is a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms. ROS 2 addresses the limitations of ROS 1 by providing improved security, real-time capabilities, and better support for commercial applications.

    Key features of ROS 2 include:
    - Improved security with authentication and encryption
    - Real-time capabilities for time-sensitive applications
    - Better support for commercial applications
    - Enhanced multi-robot systems support
    - DDS (Data Distribution Service) based communication
    """
    
    print("Example response:")
    print(example_response)
    
    # Example of conversation management
    conv_manager = ConversationManager()
    conv_manager.add_message("session_1", "user", "What is ROS 2?")
    conv_manager.add_message("session_1", "assistant", example_response)
    
    history = conv_manager.get_history("session_1")
    print(f"\nConversation history has {len(history)} messages")