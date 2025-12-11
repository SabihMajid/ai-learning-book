import { useState, useEffect } from 'react';

/**
 * Custom hook for handling text selection and sending to RAG chatbot
 */
export const useTextSelection = () => {
  const [selectedText, setSelectedText] = useState('');
  const [selectionPosition, setSelectionPosition] = useState({ x: 0, y: 0 });
  const [showRAGButton, setShowRAGButton] = useState(false);

  useEffect(() => {
    const handleSelection = () => {
      const selection = window.getSelection();
      const text = selection.toString().trim();
      
      if (text) {
        // Get selection position for floating button
        if (selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          setSelectionPosition({
            x: rect.left + window.scrollX,
            y: rect.top + window.scrollY - 40 // Position above the selection
          });
        }
        
        setSelectedText(text);
        setShowRAGButton(true);
      } else {
        setShowRAGButton(false);
      }
    };

    // Add event listeners
    document.addEventListener('mouseup', handleSelection);
    document.addEventListener('keyup', (e) => {
      if (e.key === 'Escape') {
        setShowRAGButton(false);
      }
    });

    // Cleanup
    return () => {
      document.removeEventListener('mouseup', handleSelection);
      document.removeEventListener('keyup', (e) => {
        if (e.key === 'Escape') {
          setShowRAGButton(false);
        }
      });
    };
  }, []);

  const clearSelection = () => {
    setSelectedText('');
    setShowRAGButton(false);
    if (window.getSelection) {
      window.getSelection().removeAllRanges();
    }
  };

  return {
    selectedText,
    selectionPosition,
    showRAGButton,
    clearSelection
  };
};

/**
 * Floating button component that appears when text is selected
 */
export const RAGFloatingButton = ({ 
  selectedText, 
  onOpenRAG, 
  position, 
  isVisible 
}) => {
  if (!isVisible) return null;

  return (
    <button
      onClick={() => onOpenRAG(selectedText)}
      className="fixed z-50 bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg shadow-lg text-sm font-medium"
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      aria-label="Ask AI about selected text"
    >
      <svg 
        className="w-4 h-4 inline mr-1" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24" 
        xmlns="http://www.w3.org/2000/svg"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" 
        />
      </svg>
      Ask AI
    </button>
  );
};

/**
 * Text selection highlight functionality
 */
export const addTextHighlight = (text, highlightClass = 'rag-highlight') => {
  // This would be used to programmatically highlight text
  // For now, we'll just return the function for future implementation
  return (elementRef) => {
    if (!elementRef.current) return;
    
    // Clear existing highlights
    clearHighlights(elementRef.current);
    
    // Find and highlight the text
    const walker = document.createTreeWalker(
      elementRef.current,
      NodeFilter.SHOW_TEXT,
      null,
      false
    );
    
    let node;
    while (node = walker.nextNode()) {
      if (node.textContent.includes(text)) {
        // Create a range around the text and wrap it in a highlight element
        const parent = node.parentElement;
        if (parent && !parent.classList.contains(highlightClass)) {
          parent.classList.add(highlightClass);
        }
      }
    }
  };
};

export const clearHighlights = (container) => {
  const highlights = container.querySelectorAll('.rag-highlight');
  highlights.forEach(el => {
    el.classList.remove('rag-highlight');
  });
};

// Export a utility function for making API calls to the backend
export const callRAGBackend = async (query, context = '', selectedText = '') => {
  try {
    const response = await fetch('/chatbot/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        message: query, 
        selected_text: selectedText || query,
        top_k: 5
      }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error calling RAG backend:', error);
    // Fallback to mock API if backend is not available
    return await callMockAPI(query);
  }
};

// Mock API function for fallback
const callMockAPI = async (query) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // Return mock response
  return {
    response: `This is a mock response for your query: "${query}". In a real implementation, this would come from the RAG system with actual textbook content.`,
    session_id: 'mock-session-' + Date.now(),
    query: query,
    retrieved_chunks: [
      {
        text: "This is a sample context chunk from the textbook...",
        score: 0.8,
        source: "sample_chapter.md"
      }
    ],
    timestamp: new Date().toISOString()
  };
};