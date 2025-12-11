import React, { useState, useRef, useEffect } from 'react';
import { FaRobot, FaUser, FaPaperPlane, FaTimes, FaBars } from 'react-icons/fa';

const RAGChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, type: 'ai', content: 'Hello! I\'m your AI tutor. How can I help you with robotics today?' }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputMessage
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    // Simulate AI response (in a real app, this would call your RAG API)
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        type: 'ai',
        content: `I understand you're asking about "${inputMessage}". As an AI tutor specializing in robotics, I can help explain concepts related to ROS2, robotic systems, and AI applications. Based on your current chapter on "Introduction to ROS2", I recommend reviewing the section on nodes and topics if your question relates to communication patterns in ROS2.`
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsLoading(false);
    }, 1500);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Widget Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full bg-accent-green-600 hover:bg-accent-green-700 text-charcoal-900 flex items-center justify-center shadow-lg z-40 transition-all duration-300 neon-border"
          aria-label="Open AI tutor chat"
        >
          <FaRobot className="text-2xl" />
        </button>
      )}

      {/* Chat Widget Panel */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-full max-w-md h-96 bg-charcoal-800 border border-charcoal-700 rounded-lg shadow-xl z-50 flex flex-col transform transition-all duration-300">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-charcoal-700 rounded-t-lg bg-charcoal-900/80 backdrop-blur-sm">
            <div className="flex items-center">
              <FaRobot className="text-accent-green-400 mr-2" />
              <h3 className="font-bold text-accent-green-400">AI Tutor</h3>
              <span className="ml-2 px-2 py-1 text-xs bg-green-900/30 text-green-400 rounded-full">Online</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-charcoal-400 hover:text-charcoal-200"
              aria-label="Close chat"
            >
              <FaTimes />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    message.type === 'user'
                      ? 'bg-accent-blue-600 text-charcoal-900 rounded-br-none'
                      : 'bg-charcoal-700 text-charcoal-100 rounded-bl-none'
                  }`}
                >
                  <div className="flex items-start">
                    {message.type === 'ai' && (
                      <FaRobot className="text-accent-green-400 mr-2 mt-0.5 flex-shrink-0" />
                    )}
                    <p className="text-sm">{message.content}</p>
                    {message.type === 'user' && (
                      <FaUser className="text-charcoal-900 ml-2 mt-0.5 flex-shrink-0" />
                    )}
                  </div>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-charcoal-700 text-charcoal-100 rounded-lg px-4 py-2 rounded-bl-none">
                  <div className="flex items-center">
                    <FaRobot className="text-accent-green-400 mr-2" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-accent-green-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-accent-green-400 rounded-full animate-bounce delay-100"></div>
                      <div className="w-2 h-2 bg-accent-green-400 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-charcoal-700 bg-charcoal-900/50">
            <div className="flex space-x-2">
              <textarea
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask about robotics concepts..."
                className="flex-1 bg-charcoal-700 text-charcoal-200 border border-charcoal-600 rounded-lg px-3 py-2 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-accent-green-500 focus:border-transparent"
                rows="1"
                aria-label="Type your message"
              />
              <button
                onClick={handleSendMessage}
                disabled={isLoading || !inputMessage.trim()}
                className="bg-accent-green-600 hover:bg-accent-green-700 text-charcoal-900 p-2 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                aria-label="Send message"
              >
                <FaPaperPlane />
              </button>
            </div>
            <p className="text-xs text-charcoal-500 mt-2 text-center">
              AI Tutor uses RAG to provide accurate answers based on your textbook content
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default RAGChatWidget;