import { useState } from 'react';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import { useTheme } from './ThemeContext';
import { FaRobot, FaGithub } from 'react-icons/fa';

const Header = () => {
  const { theme, toggleTheme } = useTheme();
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const navigationOptions = [
    { label: 'Tutorials', href: '/chapter/ch1' },
    { label: 'Learning Paths', href: '/learning-paths' },
    { label: 'Simulations', href: '/simulations' },
    { label: 'Resources', href: '/resources' }
  ];

  const languages = [
    { value: 'en', label: 'English' },
    { value: 'ur', label: 'اردو' }
  ];

  // Handle language change
  const handleLanguageChange = (e) => {
    const selectedLang = e.target.value;
    setSelectedLanguage(selectedLang);

    // Update URL to reflect language change
    if (typeof window !== 'undefined') {
      const pathParts = window.location.pathname.split('/');
      if (pathParts[1] && pathParts[1].length === 2) {
        // If there's already a language code in URL, replace it
        pathParts[1] = selectedLang;
        window.location.href = pathParts.join('/');
      } else {
        // Otherwise, add language code to URL
        window.location.href = `/${selectedLang}${window.location.pathname}`;
      }
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 bg-white dark:bg-dark-surface border-b border-gray-200 dark:border-gray-700 z-50">
      <div className="container mx-auto px-4 h-full flex justify-between items-center">
        {/* Logo and Title */}
        <div className="flex items-center space-x-2">
          <FaRobot className="text-dark-accent dark:text-dark-accent text-xl" />
          <Link href="/" className="text-xl font-bold font-serif">
            RoboText AI
          </Link>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex space-x-6">
          {navigationOptions.map((item, index) => (
            <Link
              key={index}
              href={item.href}
              className="font-medium hover:text-dark-accent dark:hover:text-light-accent transition-colors text-gray-700 dark:text-gray-300"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center space-x-4">
          {/* Language Selector */}
          <select
            value={selectedLanguage}
            onChange={handleLanguageChange}
            className="bg-transparent border border-gray-300 dark:border-gray-600 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-dark-accent dark:focus:ring-light-accent"
          >
            {languages.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>

          {/* GitHub Link */}
          <a
            href="https://github.com/robosavvy/robotics-textbook"
            target="_blank"
            rel="noopener noreferrer"
            className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-dark-accent dark:focus:ring-light-accent"
            aria-label="GitHub repository"
          >
            <FaGithub size={18} />
          </a>

          {/* Theme Toggle */}
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;