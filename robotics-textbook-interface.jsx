import React, { useState } from 'react';
import { FaRobot, FaGithub, FaMoon, FaSun, FaLock, FaCheck } from 'react-icons/fa';

const RoboticsTextbookInterface = () => {
  const [theme, setTheme] = useState('light');
  const [mode, setMode] = useState('student');
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  // Toggle theme
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  // Navigation options
  const navigationOptions = [
    { label: 'Tutorials', href: '#' },
    { label: 'Learning Paths', href: '#' },
    { label: 'Simulations', href: '#' },
    { label: 'Resources', href: '#' }
  ];

  // Mode options
  const modeOptions = [
    { id: 'scholar', label: 'Scholar', icon: '🎓' },
    { id: 'student', label: 'Student', icon: '📚' },
    { id: 'ai-tutor', label: 'AI Tutor Mode', icon: '🤖' }
  ];

  // Sample chapters data
  const chapters = [
    { id: 1, title: 'Introduction to ROS2', progress: 100, lessons: 5 },
    { id: 2, title: 'Robot Kinematics', progress: 80, lessons: 7 },
    { id: 3, title: 'Sensor Integration', progress: 40, lessons: 6 },
    { id: 4, title: 'Path Planning', progress: 0, lessons: 8 },
    { id: 5, title: 'Computer Vision', progress: 0, lessons: 9 },
    { id: 6, title: 'Manipulation', progress: 0, lessons: 7 }
  ];

  // Current lesson content
  const currentLessonTitle = "Introduction to ROS2 Robotics";
  const currentLessonSubtitle = "Understanding the Robot Operating System v2 architecture and core concepts";
  const currentLessonContent = `
    <p>ROS2 (Robot Operating System 2) is a flexible framework for writing robot software. It is a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.</p>

    <h3 class="text-xl font-semibold mt-6 mb-3">Core Concepts</h3>
    <p>ROS2 is built around the concept of distributed computing, where different processes (nodes) communicate with each other through messages passed over topics, services, and actions.</p>

    <h3 class="text-xl font-semibold mt-6 mb-3">Nodes</h3>
    <p>A node is a process that performs computation. ROS2 is designed to allow nodes to be written in different programming languages and run on different machines.</p>

    <h3 class="text-xl font-semibold mt-6 mb-3">Topics and Messages</h3>
    <p>Nodes communicate with each other by publishing messages to topics. Messages are data structures that are passed between nodes.</p>
  `;

  return (
    <div className={`min-h-screen ${theme === 'dark' ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'} transition-colors duration-200`}>
      {/* Header */}
      <header className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} shadow-sm sticky top-0 z-50`}>
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo and Title */}
          <div className="flex items-center space-x-2">
            <FaRobot className="text-blue-600 text-2xl" />
            <h1 className="text-xl md:text-2xl font-bold font-serif">RoboText AI</h1>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navigationOptions.map((item, index) => (
              <a 
                key={index} 
                href={item.href}
                className={`font-medium hover:text-blue-600 transition-colors ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center space-x-4">
            {/* Language Selector */}
            <select 
              value={selectedLanguage} 
              onChange={(e) => setSelectedLanguage(e.target.value)}
              className={`rounded-md border ${theme === 'dark' ? 'bg-gray-700 border-gray-600' : 'bg-white border-gray-300'} p-2 text-sm`}
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>

            {/* GitHub Link */}
            <a href="#" className="hover:text-blue-600 transition-colors">
              <FaGithub size={18} />
            </a>

            {/* Theme Toggle */}
            <button 
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'}`}
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <FaMoon size={18} /> : <FaSun size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Secondary Controls Row */}
      <div className={`${theme === 'dark' ? 'bg-gray-800' : 'bg-gray-100'} py-3 border-b ${theme === 'dark' ? 'border-gray-700' : 'border-gray-200'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="font-bold text-lg">RoboText AI</div>
          
          <div className="flex space-x-2">
            {modeOptions.map((option) => (
              <button
                key={option.id}
                onClick={() => setMode(option.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  mode === option.id
                    ? 'bg-blue-600 text-white shadow-md'
                    : `${theme === 'dark' ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-white text-gray-700 hover:bg-gray-200'}`
                }`}
              >
                <span className="mr-2">{option.icon}</span>
                {option.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
        {/* Left Sidebar - Chapter Contents */}
        <aside className={`lg:w-1/4 ${theme === 'dark' ? 'bg-gray-800' : 'bg-white'} rounded-xl shadow-md p-6 h-fit sticky top-24`}>
          <h2 className="font-bold text-lg mb-4">Chapter Contents</h2>
          
          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium">Course Progress</span>
              <span className="text-sm font-bold">42%</span>
            </div>
            <div className={`w-full h-2 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'} rounded-full overflow-hidden`}>
              <div className="h-full bg-blue-600 w-5/12"></div>
            </div>
          </div>
          
          <nav className="space-y-2">
            {chapters.map((chapter) => (
              <div 
                key={chapter.id} 
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  chapter.progress === 100 
                    ? `${theme === 'dark' ? 'bg-green-900/20 text-green-400' : 'bg-green-100 text-green-800'}`
                    : `${theme === 'dark' ? 'hover:bg-gray-700' : 'hover:bg-gray-100'}`
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-medium">{chapter.title}</h3>
                    <p className="text-xs opacity-75">{chapter.lessons} lessons</p>
                  </div>
                  {chapter.progress === 100 ? (
                    <FaCheck className="text-green-500 mt-1" size={14} />
                  ) : (
                    <FaLock className="text-gray-400 mt-1" size={14} />
                  )}
                </div>
                <div className={`mt-2 w-full h-1.5 ${theme === 'dark' ? 'bg-gray-700' : 'bg-gray-200'} rounded-full overflow-hidden`}>
                  <div 
                    className={`h-full ${
                      chapter.progress === 100 ? 'bg-green-500' : 'bg-blue-500'
                    }`} 
                    style={{ width: `${chapter.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* Main Content Area */}
        <main className="lg:w-3/4">
          <div className="mb-8">
            <h1 className="text-3xl font-bold font-serif mb-2">{currentLessonTitle}</h1>
            <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} mb-6`}>{currentLessonSubtitle}</p>
            
            <div 
              className={`prose prose-lg max-w-none ${theme === 'dark' ? 'prose-invert' : ''}`}
              dangerouslySetInnerHTML={{ __html: currentLessonContent }}
            ></div>
          </div>
          
          {/* Additional lesson components could go here */}
          <div className="flex justify-between pt-8 border-t border-gray-200 dark:border-gray-700">
            <button className={`px-4 py-2 rounded-lg ${theme === 'dark' ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-200 hover:bg-gray-300'} transition-colors`}>
              ← Previous Lesson
            </button>
            <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Next Lesson →
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};

export default RoboticsTextbookInterface;