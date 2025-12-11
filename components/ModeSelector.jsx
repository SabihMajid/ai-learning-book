const ModeSelector = ({ currentMode, setMode }) => {
  const modes = [
    { id: 'scholar', label: 'Scholar', icon: '🎓' },
    { id: 'student', label: 'Student', icon: '📚' },
    { id: 'ai-tutor', label: 'AI Tutor Mode', icon: '🤖' }
  ];

  return (
    <div className="py-3 border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="font-bold text-lg hidden md:block">RoboText AI</div>
        
        <div className="flex flex-wrap gap-2">
          {modes.map((mode) => (
            <button
              key={mode.id}
              onClick={() => setMode(mode.id)}
              className={`pill ${
                currentMode === mode.id 
                  ? 'pill-active' 
                  : 'pill-inactive'
              }`}
            >
              <span className="mr-2">{mode.icon}</span>
              {mode.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ModeSelector;