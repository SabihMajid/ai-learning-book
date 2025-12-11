import { useState } from 'react';
import PersonalizeModal from './PersonalizeModal';
import UrduToggle from './UrduToggle';
import { FaDownload, FaRobot } from 'react-icons/fa';

const ChapterHeader = ({ title, subtitle }) => {
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);
  const [urduMode, setUrduMode] = useState(false);

  const handleUrduToggle = () => {
    setUrduMode(!urduMode);
    // Show toast notification
    alert(`${!urduMode ? 'Urdu' : 'English'} mode ${!urduMode ? 'ON' : 'OFF'}`);
  };

  return (
    <div className="mb-8">
      <div className="flex flex-col md:flex-row md:items-start md:items-center justify-between gap-6 mb-8">
        <div className="flex-1">
          <h1 className="text-4xl font-serif font-bold text-gray-900 dark:text-white mb-2">{title}</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">{subtitle}</p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setIsPersonalizeOpen(true)}
            className="btn btn-outline text-sm flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-2.573 1.066c-.94 1.543.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 002.572-1.065c.94-1.543-.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Personalize
          </button>

          <UrduToggle urduMode={urduMode} toggleUrdu={handleUrduToggle} />

          <button className="btn btn-outline text-sm flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <FaDownload size={14} /> Download
          </button>

          <button className="btn btn-outline text-sm flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <FaRobot size={14} /> AI Summary
          </button>
        </div>
      </div>
      
      <PersonalizeModal 
        isOpen={isPersonalizeOpen} 
        onClose={() => setIsPersonalizeOpen(false)} 
      />
    </div>
  );
};

export default ChapterHeader;