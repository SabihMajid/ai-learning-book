import { useState, useRef, useEffect } from 'react';
import { FaRobot, FaTimes, FaPaperPlane } from 'react-icons/fa';

const RAGDock = ({ isOpen, onClose, selectedText = '' }) => {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState(selectedText);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const messagesEndRef = useRef(null);

  // Scroll to bottom of messages
  useEffect(() => {
    if (messagesEndRef.current && typeof window !== 'undefined') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Add initial message if selectedText is provided
  useEffect(() => {
    if (selectedText && messages.length === 0) {
      setMessages([{
        id: 'initial',
        text: `You selected: "${selectedText.substring(0, 100)}${selectedText.length > 100 ? '...' : ''}"\n\nAsk me anything about this text!`,
        sender: 'ai'
      }]);
    }
  }, [selectedText]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    // Add user message
    const userMessage = { id: Date.now(), text: inputValue, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Call the backend RAG API via Next.js API route
      const response = await fetch('/api/rag-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: userMessage.text,
          session_id: sessionId,
          selected_text: selectedText,
          top_k: 5
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      
      // Update session ID
      if (data.session_id && !sessionId) {
        setSessionId(data.session_id);
      }

      // Add AI response
      const aiMessage = {
        id: Date.now() + 1,
        text: data.response,
        sender: 'ai'
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error getting AI response:', error);
      const errorMessage = {
        id: Date.now() + 1,
        text: 'Sorry, I encountered an error processing your request. Please try again.',
        sender: 'ai'
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`fixed top-0 right-0 h-full w-full md:w-96 bg-white dark:bg-dark-surface shadow-xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
      <div className="h-full flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <div className="flex items-center">
            <FaRobot className="text-dark-accent dark:text-light-accent mr-2" />
            <h2 className="text-lg font-semibold">AI Assistant</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
            aria-label="Close chat"
          >
            <FaTimes />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 && (
            <div className="text-center text-gray-500 dark:text-gray-400 py-8">
              <p>Ask me anything about the content you're reading!</p>
              {selectedText && <p className="mt-2 text-sm italic">Selected: "{selectedText.substring(0, 50)}..."</p>}
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`p-3 rounded-lg max-w-[85%] ${
                message.sender === 'user'
                  ? 'bg-blue-100 dark:bg-blue-900/30 ml-auto'
                  : 'bg-gray-100 dark:bg-gray-800'
              }`}
            >
              {message.text}
            </div>
          ))}

          {isLoading && (
            <div className="p-3 rounded-lg bg-gray-100 dark:bg-gray-800 max-w-[85%]">
              <div className="flex space-x-2">
                <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></div>
                <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce delay-100"></div>
                <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce delay-200"></div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask about the content..."
              className="flex-1 border border-gray-300 dark:border-gray-600 rounded-l-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-dark-accent dark:focus:ring-light-accent dark:bg-gray-800"
              disabled={isLoading}
            />
            <button
              type="submit"
              className="bg-dark-accent dark:bg-light-accent text-white px-4 py-2 rounded-r-lg hover:opacity-90 disabled:opacity-50 flex items-center justify-center"
              disabled={isLoading || !inputValue.trim()}
            >
              <FaPaperPlane size={16} />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RAGDock;