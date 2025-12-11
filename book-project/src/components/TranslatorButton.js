import React, { useState } from 'react';
import { FaGlobe, FaChevronDown, FaCheck } from 'react-icons/fa';

const TranslatorButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  const languages = [
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'ja', name: '日本語', flag: '🇯🇵' },
    { code: 'zh', name: '中文', flag: '🇨🇳' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
    { code: 'ru', name: 'Русский', flag: '🇷🇺' },
    { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  ];

  const handleLanguageSelect = (languageCode) => {
    setSelectedLanguage(languageCode);
    setIsOpen(false);
    // In a real app, this would trigger content translation
    console.log(`Language changed to: ${languageCode}`);
  };

  const currentLanguage = languages.find(lang => lang.code === selectedLanguage);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-charcoal-700 hover:bg-charcoal-600 text-charcoal-200 border border-charcoal-600 transition-all duration-300 neon-border"
        aria-label="Language selector"
      >
        <FaGlobe className="text-accent-green-400" />
        <span>{currentLanguage.flag} {currentLanguage.name}</span>
        <FaChevronDown className={`ml-1 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 bg-charcoal-800 border border-charcoal-700 rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
          <div className="p-2">
            <h3 className="text-charcoal-300 text-sm font-medium mb-2 px-2">Select Language</h3>
            {languages.map((language) => (
              <button
                key={language.code}
                onClick={() => handleLanguageSelect(language.code)}
                className={`w-full flex items-center justify-between px-3 py-2 rounded-md text-left transition-colors ${
                  selectedLanguage === language.code
                    ? 'bg-accent-green-600/20 text-accent-green-400'
                    : 'text-charcoal-200 hover:bg-charcoal-700'
                }`}
              >
                <div className="flex items-center">
                  <span className="mr-3">{language.flag}</span>
                  <span>{language.name}</span>
                </div>
                {selectedLanguage === language.code && (
                  <FaCheck className="text-accent-green-400" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default TranslatorButton;