import React, { useState, useEffect } from 'react';
import { FaRobot, FaGlobe, FaUser, FaBars, FaTimes, FaBook, FaGraduationCap, FaLaptopCode } from 'react-icons/fa';
import Link from '@docusaurus/Link';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMode, setCurrentMode] = useState('student'); // Default to Student Mode

  // Mode toggle handler
  const toggleMode = (mode) => {
    setCurrentMode(mode);
    document.body.className = ''; // Clear existing classes
    document.body.classList.add(`mode-${mode}`);
  };

  // Apply mode class to body when mode changes
  useEffect(() => {
    document.body.className = ''; // Clear existing classes
    document.body.classList.add(`mode-${currentMode}`);
  }, [currentMode]);

  // Menu items for different modes
  const modeItems = [
    { id: 'scholar', label: 'Scholar Mode', icon: <FaRobot className="mr-2" /> },
    { id: 'student', label: 'Student Mode', icon: <FaUser className="mr-2" /> },
    { id: 'tutor', label: 'AI Tutor Mode', icon: <FaRobot className="mr-2" /> },
  ];

  // Navigation items
  const navItems = [
    {
      label: 'Tutorials',
      href: '/docs/intro/introduction',
      icon: <FaBook className="mr-2" />
    },
    {
      label: 'Learning Paths',
      href: '/docs/beginner/basic-concepts',
      icon: <FaGraduationCap className="mr-2" />
    },
    {
      label: 'Simulations',
      href: '/docs/tutorials/navigation-tutorial',
      icon: <FaLaptopCode className="mr-2" />
    }
  ];

  return (
    <nav className="charcoal-bg sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="bg-accent-green-500 w-8 h-8 rounded-md flex items-center justify-center">
                <FaRobot className="text-charcoal-900 text-lg" />
              </div>
              <Link to="/" className="ml-3 text-xl font-bold text-accent-green-400 hover:text-accent-green-300 transition-colors">
                RoboText AI
              </Link>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="text-charcoal-200 hover:text-accent-green-400 px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center"
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Mode Toggle Buttons */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-3">
              {modeItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => toggleMode(item.id)}
                  className={`px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 ${
                    currentMode === item.id
                      ? 'bg-accent-green-600 text-charcoal-900'
                      : 'bg-charcoal-700 text-charcoal-200 hover:bg-charcoal-600'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center">
            <Link
              to="/docs/intro/introduction"
              className="p-2 rounded-full text-charcoal-300 hover:text-accent-green-400 transition-colors"
              aria-label="Documentation"
            >
              <FaBook className="h-5 w-5" />
            </Link>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md text-charcoal-300 hover:text-accent-green-400 focus:outline-none"
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <FaTimes className="h-6 w-6" /> : <FaBars className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-charcoal-200 hover:text-accent-green-400 block px-3 py-2 rounded-md text-base font-medium flex items-center"
                onClick={() => setIsOpen(false)}
              >
                {item.icon}
                {item.label}
              </Link>
            ))}

            <div className="pt-4 pb-3 border-t border-charcoal-700">
              <div className="flex flex-col space-y-2">
                {modeItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      toggleMode(item.id);
                      setIsOpen(false);
                    }}
                    className={`flex items-center px-3 py-2 rounded-md text-base font-medium transition-all ${
                      currentMode === item.id
                        ? 'bg-accent-green-600 text-charcoal-900'
                        : 'bg-charcoal-700 text-charcoal-200 hover:bg-charcoal-600'
                    }`}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;