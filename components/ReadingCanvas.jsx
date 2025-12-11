import { useState, useEffect } from 'react';
import ChapterHeader from './ChapterHeader';

const ReadingCanvas = ({ content, title, subtitle }) => {
  const [selectedText, setSelectedText] = useState('');
  const [showRAGBubble, setShowRAGBubble] = useState(false);
  const [ragBubblePosition, setRagBubblePosition] = useState({ x: 0, y: 0 });

  // Handle text selection for RAG functionality
  useEffect(() => {
    // Only run on client side
    if (typeof window !== 'undefined') {
      const handleSelection = () => {
        const selection = window.getSelection();
        const text = selection.toString().trim();

        if (text.length > 5) { // Only show for selections longer than 5 characters
          setSelectedText(text);

          // Position the RAG bubble near the selection
          const range = selection.getRangeAt(0);
          const rect = range.getBoundingClientRect();
          setRagBubblePosition({
            x: rect.left + window.scrollX,
            y: rect.top + window.scrollY - 40  // Position above the selection
          });
          setShowRAGBubble(true);
        } else {
          setShowRAGBubble(false);
        }
      };

      document.addEventListener('mouseup', handleSelection);
      // Also listen for keyboard selection (like Shift+Arrow keys)
      document.addEventListener('keyup', (e) => {
        if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Meta') {
          // Small delay to allow selection to complete
          setTimeout(handleSelection, 10);
        }
      });

      return () => {
        document.removeEventListener('mouseup', handleSelection);
        document.removeEventListener('keyup', (e) => {
          if (e.key === 'Shift' || e.key === 'Control' || e.key === 'Meta') {
            setTimeout(handleSelection, 10);
          }
        });
      };
    }
  }, []);

  // Handle RAG bubble click
  const handleRagBubbleClick = () => {
    // Dispatch custom event to open RAG dock with selected text
    const event = new CustomEvent('openRagDockWithText', { detail: { selectedText } });
    window.dispatchEvent(event);

    setShowRAGBubble(false);
  };

  return (
    <div className="reading-width mx-auto w-full max-w-4xl">
      <ChapterHeader title={title} subtitle={subtitle} />

      {showRAGBubble && typeof window !== 'undefined' && (
        <button
          onClick={handleRagBubbleClick}
          className="fixed z-50 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-full shadow-xl text-sm font-medium flex items-center gap-1 transition-all duration-200 transform hover:scale-105"
          style={{
            left: ragBubblePosition.x,
            top: ragBubblePosition.y,
            transform: 'translate(-50%, -100%)' // Position above the selection and center
          }}
          aria-label="Ask AI about selected text"
        >
          <svg
            className="w-4 h-4"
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
          <span>Ask AI</span>
        </button>
      )}

      <div className="bg-white dark:bg-dark-surface rounded-lg p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-800">
        <div
          className="mdx-content prose prose-lg max-w-none dark:prose-invert prose-headings:font-serif prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-h4:text-lg prose-p:leading-relaxed prose-p:text-base prose-code:rounded prose-code:px-1 prose-code:py-0.5 prose-code:bg-gray-100 dark:prose-code:bg-gray-800 prose-code:text-red-600 dark:prose-code:text-red-400 prose-pre:bg-gray-50 dark:prose-pre:bg-gray-900 prose-pre:p-4 prose-blockquote:border-l-4 prose-blockquote:border-blue-500 prose-blockquote:italic prose-blockquote:pl-4 prose-blockquote:pr-4 prose-blockquote:bg-blue-50/50 dark:prose-blockquote:bg-blue-900/20 prose-ul:list-disc prose-ol:list-decimal prose-li:mb-1"
          dangerouslySetInnerHTML={{ __html: content || '<p>Content not available</p>' }}
        />
      </div>
    </div>
  );
};

export default ReadingCanvas;