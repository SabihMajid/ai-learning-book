import { useState, useEffect } from 'react';
import { FaTimes } from 'react-icons/fa';

const PersonalizeModal = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    skillLevel: 'intermediate',
    hardware: 'pc',
    goal: 'learning'
  });

  // Load saved preferences from localStorage
  useEffect(() => {
    const savedPreferences = localStorage.getItem('userPreferences');
    if (savedPreferences) {
      setFormData(JSON.parse(savedPreferences));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem('userPreferences', JSON.stringify(formData));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-dark-surface rounded-xl shadow-lg w-full max-w-md">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">Personalize Your Learning</h2>
            <button 
              onClick={onClose}
              className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700"
              aria-label="Close modal"
            >
              <FaTimes />
            </button>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Skill Level</label>
                <div className="space-y-2">
                  {['beginner', 'intermediate', 'advanced'].map(level => (
                    <label key={level} className="flex items-center">
                      <input
                        type="radio"
                        name="skillLevel"
                        value={level}
                        checked={formData.skillLevel === level}
                        onChange={handleChange}
                        className="mr-2 focus:ring-dark-accent dark:focus:ring-light-accent"
                      />
                      <span className="capitalize">{level}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Hardware Platform</label>
                <div className="space-y-2">
                  {['pc', 'jetson', 'cloud'].map(platform => (
                    <label key={platform} className="flex items-center">
                      <input
                        type="radio"
                        name="hardware"
                        value={platform}
                        checked={formData.hardware === platform}
                        onChange={handleChange}
                        className="mr-2 focus:ring-dark-accent dark:focus:ring-light-accent"
                      />
                      <span className="capitalize">{platform}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">Learning Goal</label>
                <select
                  name="goal"
                  value={formData.goal}
                  onChange={handleChange}
                  className="w-full border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-dark-accent dark:focus:ring-light-accent"
                >
                  <option value="learning">Learning</option>
                  <option value="research">Research</option>
                  <option value="development">Development</option>
                  <option value="hobby">Hobby</option>
                </select>
              </div>
            </div>

            <div className="mt-6 flex justify-end space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="btn btn-outline"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn btn-primary"
              >
                Save Preferences
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PersonalizeModal;