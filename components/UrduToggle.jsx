import { FaGlobeAsia } from 'react-icons/fa';

const UrduToggle = ({ urduMode, toggleUrdu }) => {
  return (
    <button
      onClick={toggleUrdu}
      className={`btn btn-outline text-sm flex items-center gap-1 ${
        urduMode 
          ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' 
          : ''
      }`}
    >
      <FaGlobeAsia size={14} /> 
      {urduMode ? 'اردو' : 'English'}
    </button>
  );
};

export default UrduToggle;