import React, { useState } from 'react';
import { FaUser, FaSlidersH, FaCheck, FaTimes } from 'react-icons/fa';

const PersonalizeButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [preferences, setPreferences] = useState({
    experience: 'beginner',
    interests: ['robotics', 'ai', 'programming'],
    learningStyle: 'visual',
    notification: true,
  });

  const experienceLevels = [
    { value: 'beginner', label: 'Beginner', description: 'Just starting with robotics' },
    { value: 'intermediate', label: 'Intermediate', description: 'Some experience with ROS' },
    { value: 'advanced', label: 'Advanced', description: 'Experienced roboticist' },
    { value: 'expert', label: 'Expert', description: 'ROS2 expert or researcher' },
  ];

  const interestsOptions = [
    { value: 'robotics', label: 'Robotics' },
    { value: 'ai', label: 'Artificial Intelligence' },
    { value: 'programming', label: 'Programming' },
    { value: 'simulations', label: 'Simulations' },
    { value: 'hardware', label: 'Hardware' },
    { value: 'research', label: 'Research' },
  ];

  const learningStyles = [
    { value: 'visual', label: 'Visual Learner', description: 'Prefer diagrams and videos' },
    { value: 'text', label: 'Reading Learner', description: 'Prefer detailed text explanations' },
    { value: 'hands-on', label: 'Hands-on Learner', description: 'Prefer practical exercises' },
    { value: 'audio', label: 'Audio Learner', description: 'Prefer audio explanations' },
  ];

  const toggleInterest = (interest) => {
    setPreferences(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }));
  };

  const applyPreferences = () => {
    // In a real app, this would update the user's preferences in the system
    console.log('Applying preferences:', preferences);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-charcoal-700 hover:bg-charcoal-600 text-charcoal-200 border border-charcoal-600 transition-all duration-300 cyber-border"
        aria-label="Personalize settings"
      >
        <FaUser className="text-accent-blue-400" />
        <span>Personalize</span>
        <FaSlidersH className="ml-1" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-96 bg-charcoal-800 border border-charcoal-700 rounded-lg shadow-xl z-50">
          <div className="p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-accent-blue-400">Personalize Your Experience</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-charcoal-500 hover:text-charcoal-200"
              >
                <FaTimes />
              </button>
            </div>

            {/* Experience Level */}
            <div className="mb-6">
              <h4 className="text-charcoal-200 font-medium mb-3">Experience Level</h4>
              <div className="grid grid-cols-2 gap-2">
                {experienceLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setPreferences(prev => ({ ...prev, experience: level.value }))}
                    className={`p-3 rounded-lg border transition-all ${
                      preferences.experience === level.value
                        ? 'bg-accent-blue-600/20 border-accent-blue-500 text-accent-blue-100'
                        : 'bg-charcoal-700 border-charcoal-600 text-charcoal-300 hover:bg-charcoal-600'
                    }`}
                  >
                    <div className="font-medium">{level.label}</div>
                    <div className="text-xs mt-1">{level.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Interests */}
            <div className="mb-6">
              <h4 className="text-charcoal-200 font-medium mb-3">Interests</h4>
              <div className="flex flex-wrap gap-2">
                {interestsOptions.map((interest) => (
                  <button
                    key={interest.value}
                    onClick={() => toggleInterest(interest.value)}
                    className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                      preferences.interests.includes(interest.value)
                        ? 'bg-accent-green-600 text-charcoal-900'
                        : 'bg-charcoal-700 text-charcoal-300 hover:bg-charcoal-600'
                    }`}
                  >
                    {interest.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Learning Style */}
            <div className="mb-6">
              <h4 className="text-charcoal-200 font-medium mb-3">Learning Style</h4>
              <div className="space-y-2">
                {learningStyles.map((style) => (
                  <button
                    key={style.value}
                    onClick={() => setPreferences(prev => ({ ...prev, learningStyle: style.value }))}
                    className={`w-full text-left p-3 rounded-lg border transition-all ${
                      preferences.learningStyle === style.value
                        ? 'bg-accent-green-600/20 border-accent-green-500 text-accent-green-100'
                        : 'bg-charcoal-700 border-charcoal-600 text-charcoal-300 hover:bg-charcoal-600'
                    }`}
                  >
                    <div className="font-medium">{style.label}</div>
                    <div className="text-xs mt-1">{style.description}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Notifications */}
            <div className="mb-6">
              <div className="flex items-center justify-between">
                <span className="text-charcoal-200">Enable Notifications</span>
                <button
                  onClick={() => setPreferences(prev => ({ ...prev, notification: !prev.notification }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    preferences.notification ? 'bg-accent-green-600' : 'bg-charcoal-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-charcoal-900 transition-transform ${
                      preferences.notification ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3">
              <button
                onClick={() => setIsOpen(false)}
                className="flex-1 btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={applyPreferences}
                className="flex-1 btn-accent flex items-center justify-center"
              >
                <FaCheck className="mr-2" /> Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PersonalizeButton;