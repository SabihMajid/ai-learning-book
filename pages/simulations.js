import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';
import ModeSelector from '../components/ModeSelector';
import Footer from '../components/Footer';
import { useTheme } from '../components/ThemeContext';

export default function Simulations() {
  const { theme } = useTheme();

  const simulations = [
    {
      title: 'Gazebo Simulation',
      description: 'Simulate robots in realistic 3D environments',
      technologies: ['Gazebo', 'ROS2', 'Python'],
      level: 'Intermediate',
      href: '/chapter/ch1'
    },
    {
      title: 'Isaac Sim',
      description: 'NVIDIA Isaac for AI-powered robotics simulation',
      technologies: ['Isaac Sim', 'ROS2', 'Python'],
      level: 'Advanced',
      href: '/chapter/ch1'
    },
    {
      title: 'Webots',
      description: 'Open-source robotics simulation platform',
      technologies: ['Webots', 'ROS2', 'Python'],
      level: 'Beginner',
      href: '/chapter/ch1'
    },
    {
      title: 'PyBullet',
      description: 'Physics-based robotics simulation',
      technologies: ['PyBullet', 'Python'],
      level: 'Intermediate',
      href: '/chapter/ch1'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-dark-surface">
      <Head>
        <title>Simulations - RoboText AI</title>
        <meta name="description" content="Interactive robotics simulations" />
      </Head>

      <Header />
      <ModeSelector currentMode="student" setMode={() => {}} />

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2 text-gray-900 dark:text-white">
            Simulations
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
            Interactive robotics simulations to practice your skills
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {simulations.map((sim, index) => (
              <div key={index} className="card p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {sim.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {sim.description}
                </p>
                
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {sim.technologies.map((tech, idx) => (
                      <span 
                        key={idx} 
                        className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-xs rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    sim.level === 'Beginner' 
                      ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' 
                      : sim.level === 'Intermediate'
                      ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                      : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                  }`}>
                    {sim.level}
                  </span>
                </div>
                
                <Link 
                  href={sim.href}
                  className="btn btn-primary"
                >
                  Try Simulation
                </Link>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}