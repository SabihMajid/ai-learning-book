import React, { useState, useEffect } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import InterfaceSidebar from '../components/InterfaceSidebar';

const RoboticsInterface = () => {
  const { siteConfig } = useDocusaurusContext();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [robotStatus, setRobotStatus] = useState('idle');
  const [simulationTime, setSimulationTime] = useState(0);
  const [isConnected, setIsConnected] = useState(false);

  // Simulate connection
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsConnected(true);
    }, 1000);
    
    return () => clearTimeout(timer);
  }, []);

  // Simulate simulation time
  useEffect(() => {
    let interval;
    if (robotStatus === 'running') {
      interval = setInterval(() => {
        setSimulationTime(prev => prev + 0.1);
      }, 100);
    }
    return () => clearInterval(interval);
  }, [robotStatus]);

  const startSimulation = () => {
    setRobotStatus('running');
  };

  const stopSimulation = () => {
    setRobotStatus('idle');
    setSimulationTime(0);
  };

  const modules = [
    {
      id: 1,
      title: 'Introduction to Humanoid Robotics',
      description: 'Learn the fundamentals of humanoid robot design and control',
      path: '/docs/physical-ai/introduction',
      progress: 45,
      status: 'in-progress'
    },
    {
      id: 2,
      title: 'The Digital Twin (Gazebo & Unity)',
      description: 'Master physics simulation and sensor integration',
      path: '/docs/robotic-digital-twin/index',
      progress: 0,
      status: 'not-started'
    },
    {
      id: 3,
      title: 'Locomotion and Control',
      description: 'Advanced walking gait and balance control systems',
      path: '/docs/physical-ai/locomotion',
      progress: 0,
      status: 'locked'
    },
    {
      id: 4,
      title: 'Perception Systems',
      description: 'Sensors, computer vision, and environment understanding',
      path: '/docs/advanced/perception',
      progress: 0,
      status: 'locked'
    }
  ];

  const quickActions = [
    {
      title: 'Start Simulation',
      icon: '▶️',
      action: startSimulation,
      disabled: robotStatus === 'running'
    },
    {
      title: 'Stop Simulation',
      icon: '⏹️',
      action: stopSimulation,
      disabled: robotStatus === 'idle'
    },
    {
      title: 'Reset Robot',
      icon: '🔄',
      action: () => console.log('Reset'),
      disabled: false
    },
    {
      title: 'Calibrate Sensors',
      icon: '🔧',
      action: () => console.log('Calibrate'),
      disabled: false
    }
  ];

  return (
    <Layout
      title={`Robotics Interface - ${siteConfig.title}`}
      description="Interactive interface for robotics education and simulation">
      <div className="min-h-screen bg-gradient-to-br from-charcoal-900 via-primary-900 to-charcoal-950 text-charcoal-100">
        {/* Header */}
        <header className="bg-charcoal-900/80 backdrop-blur-sm border-b border-charcoal-700 sticky top-0 z-50">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-accent-green-600 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🤖</span>
                </div>
                <div>
                  <h1 className="text-xl font-bold">Robotics Education Platform</h1>
                  <p className="text-sm text-charcoal-400">Interactive Learning Environment</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <div className={`flex items-center space-x-2 px-3 py-1 rounded-full text-sm ${
                  isConnected ? 'bg-accent-green-900/30 text-accent-green-400' : 'bg-charcoal-700 text-charcoal-400'
                }`}>
                  <div className={`w-2 h-2 rounded-full ${isConnected ? 'bg-accent-green-500 animate-pulse' : 'bg-charcoal-500'}`}></div>
                  <span>{isConnected ? 'Connected' : 'Disconnected'}</span>
                </div>
              </div>
            </div>
          </div>
        </header>

        <div className="container mx-auto px-4 py-8">
          {/* Status Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-charcoal-800/50 border border-charcoal-700 rounded-xl p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-medium text-charcoal-400">Simulation Status</h3>
                <div className={`w-3 h-3 rounded-full ${
                  robotStatus === 'running' ? 'bg-accent-green-500 animate-pulse' : 'bg-charcoal-500'
                }`}></div>
              </div>
              <p className="text-2xl font-bold capitalize">{robotStatus}</p>
            </div>
            
            <div className="bg-charcoal-800/50 border border-charcoal-700 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-sm font-medium text-charcoal-400 mb-2">Simulation Time</h3>
              <p className="text-2xl font-bold">{simulationTime.toFixed(1)}s</p>
            </div>
            
            <div className="bg-charcoal-800/50 border border-charcoal-700 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-sm font-medium text-charcoal-400 mb-2">Active Modules</h3>
              <p className="text-2xl font-bold">{modules.length}</p>
            </div>
            
            <div className="bg-charcoal-800/50 border border-charcoal-700 rounded-xl p-6 backdrop-blur-sm">
              <h3 className="text-sm font-medium text-charcoal-400 mb-2">Completion</h3>
              <p className="text-2xl font-bold">{Math.round(modules.reduce((acc, mod) => acc + mod.progress, 0) / modules.length)}%</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Quick Actions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  disabled={action.disabled}
                  className={`p-4 rounded-xl border transition-all duration-300 ${
                    action.disabled 
                      ? 'bg-charcoal-800/30 border-charcoal-700 text-charcoal-500 cursor-not-allowed' 
                      : 'bg-charcoal-800/50 border-charcoal-700 hover:border-accent-green-500 hover:bg-accent-green-900/20 text-charcoal-100 hover:scale-105'
                  }`}
                >
                  <div className="text-2xl mb-2">{action.icon}</div>
                  <div className="text-sm font-medium">{action.title}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 bg-charcoal-800/50 rounded-xl p-1 mb-8 border border-charcoal-700">
            {['dashboard', 'modules', 'simulation', 'resources'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 ${
                  activeTab === tab
                    ? 'bg-accent-green-600 text-white shadow-neon'
                    : 'text-charcoal-400 hover:text-charcoal-200'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          {/* Content Area */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Modules List */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold mb-4">Learning Modules</h2>
              <div className="space-y-4">
                {modules.map((module) => (
                  <div key={module.id} className="bg-charcoal-800/50 border border-charcoal-700 rounded-xl p-6 backdrop-blur-sm hover:shadow-lg transition-all duration-300">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-1">{module.title}</h3>
                        <p className="text-charcoal-400 text-sm mb-3">{module.description}</p>
                        <div className="flex items-center space-x-4 text-sm text-charcoal-500">
                          <span className={`px-2 py-1 rounded-full text-xs ${
                            module.status === 'in-progress' ? 'bg-accent-blue-900/30 text-accent-blue-400' :
                            module.status === 'not-started' ? 'bg-charcoal-700 text-charcoal-400' :
                            'bg-charcoal-700 text-charcoal-500'
                          }`}>
                            {module.status.replace('-', ' ').toUpperCase()}
                          </span>
                          <span>{module.progress}% complete</span>
                        </div>
                      </div>
                      <Link to={module.path} className="ml-4">
                        <button className="bg-accent-green-600 hover:bg-accent-green-700 text-white px-4 py-2 rounded-lg transition-colors duration-300">
                          {module.progress > 0 ? 'Continue' : 'Start'}
                        </button>
                      </Link>
                    </div>
                    <div className="w-full bg-charcoal-700 rounded-full h-2">
                      <div 
                        className="bg-accent-green-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${module.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <InterfaceSidebar />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default RoboticsInterface;