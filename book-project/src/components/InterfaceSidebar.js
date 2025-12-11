import React from 'react';
import Link from '@docusaurus/Link';

const InterfaceSidebar = () => {
  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div className="bg-charcoal-800/50 border border-charcoal-700 rounded-xl p-6 backdrop-blur-sm">
        <h3 className="text-lg font-semibold mb-4 text-charcoal-100">Navigation</h3>
        <nav className="space-y-2">
          <Link 
            to="/interface" 
            className="block py-2 px-3 rounded-lg text-charcoal-300 hover:text-charcoal-100 hover:bg-charcoal-700/50 transition-colors duration-200"
          >
            Dashboard
          </Link>
          <Link 
            to="/interface#modules" 
            className="block py-2 px-3 rounded-lg text-charcoal-300 hover:text-charcoal-100 hover:bg-charcoal-700/50 transition-colors duration-200"
          >
            Learning Modules
          </Link>
          <Link 
            to="/interface#simulation" 
            className="block py-2 px-3 rounded-lg text-charcoal-300 hover:text-charcoal-100 hover:bg-charcoal-700/50 transition-colors duration-200"
          >
            Simulation
          </Link>
          <Link 
            to="/interface#resources" 
            className="block py-2 px-3 rounded-lg text-charcoal-300 hover:text-charcoal-100 hover:bg-charcoal-700/50 transition-colors duration-200"
          >
            Resources
          </Link>
        </nav>
      </div>

      {/* Quick Stats */}
      <div className="bg-charcoal-800/50 border border-charcoal-700 rounded-xl p-6 backdrop-blur-sm">
        <h3 className="text-lg font-semibold mb-4 text-charcoal-100">Quick Stats</h3>
        <div className="space-y-3">
          <div className="flex justify-between">
            <span className="text-charcoal-400">Active Modules</span>
            <span className="text-charcoal-100 font-medium">4</span>
          </div>
          <div className="flex justify-between">
            <span className="text-charcoal-400">Total Lessons</span>
            <span className="text-charcoal-100 font-medium">24</span>
          </div>
          <div className="flex justify-between">
            <span className="text-charcoal-400">Hours Learned</span>
            <span className="text-charcoal-100 font-medium">42</span>
          </div>
          <div className="flex justify-between">
            <span className="text-charcoal-400">Completion</span>
            <span className="text-accent-green-400 font-medium">35%</span>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-charcoal-800/50 border border-charcoal-700 rounded-xl p-6 backdrop-blur-sm">
        <h3 className="text-lg font-semibold mb-4 text-charcoal-100">Recent Activity</h3>
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-accent-green-500 rounded-full"></div>
            <span className="text-charcoal-300 text-sm">Completed 'Introduction to ROS2'</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-accent-blue-500 rounded-full"></div>
            <span className="text-charcoal-300 text-sm">Started 'Digital Twin Concepts'</span>
          </div>
          <div className="flex items-center space-x-3">
            <div className="w-2 h-2 bg-accent-green-500 rounded-full"></div>
            <span className="text-charcoal-300 text-sm">Passed 'Gazebo Simulation Quiz'</span>
          </div>
        </div>
      </div>

      {/* Support */}
      <div className="bg-charcoal-800/50 border border-charcoal-700 rounded-xl p-6 backdrop-blur-sm">
        <h3 className="text-lg font-semibold mb-4 text-charcoal-100">Support</h3>
        <div className="space-y-3">
          <Link 
            to="https://answers.ros.org/questions/" 
            className="block py-2 px-3 rounded-lg text-charcoal-300 hover:text-charcoal-100 hover:bg-charcoal-700/50 transition-colors duration-200 text-sm"
          >
            ROS Answers
          </Link>
          <Link 
            to="https://stackoverflow.com/questions/tagged/ros2" 
            className="block py-2 px-3 rounded-lg text-charcoal-300 hover:text-charcoal-100 hover:bg-charcoal-700/50 transition-colors duration-200 text-sm"
          >
            Stack Overflow
          </Link>
          <Link 
            to="/docs/intro/introduction" 
            className="block py-2 px-3 rounded-lg text-charcoal-300 hover:text-charcoal-100 hover:bg-charcoal-700/50 transition-colors duration-200 text-sm"
          >
            Documentation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default InterfaceSidebar;