import { useState } from 'react';
import { FaCopy, FaCheck } from 'react-icons/fa';

const CodeBlock = ({ children, className = '', language = 'text' }) => {
  const [copied, setCopied] = useState(false);
  const code = children.trim();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative group">
      <pre className={`bg-gray-900 text-gray-100 p-4 rounded-lg my-4 overflow-x-auto font-mono text-sm ${className}`}>
        <code>{code}</code>
      </pre>
      <button
        onClick={handleCopy}
        className="absolute top-2 right-2 p-1.5 rounded bg-gray-800/70 hover:bg-gray-700/70 text-gray-200 hover:text-white transition-colors opacity-0 group-hover:opacity-100 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-white"
        aria-label="Copy code to clipboard"
      >
        {copied ? <FaCheck size={14} /> : <FaCopy size={14} />}
      </button>
      {language && (
        <span className="absolute top-2 left-2 text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">
          {language}
        </span>
      )}
    </div>
  );
};

export default CodeBlock;