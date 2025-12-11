import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';
import ModeSelector from '../components/ModeSelector';
import Footer from '../components/Footer';
import { useTheme } from '../components/ThemeContext';

export default function LearningPaths() {
  const { theme } = useTheme();

  const learningPaths = [
    {
      title: 'Beginner Robotics',
      description: 'Start your robotics journey with fundamentals',
      level: 'Beginner',
      duration: '4 weeks',
      href: '/chapter/ch1'
    },
    {
      title: 'ROS2 Development',
      description: 'Master the Robot Operating System',
      level: 'Intermediate',
      duration: '6 weeks',
      href: '/chapter/ch1'
    },
    {
      title: 'AI & Machine Learning in Robotics',
      description: 'Advanced concepts in robot intelligence',
      level: 'Advanced',
      duration: '8 weeks',
      href: '/chapter/ch1'
    },
    {
      title: 'Simulation & Gazebo',
      description: 'Learn to simulate robots in virtual environments',
      level: 'Intermediate',
      duration: '5 weeks',
      href: '/chapter/ch1'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-dark-surface">
      <Head>
        <title>Learning Paths - RoboText AI</title>
        <meta name="description" content="Structured learning paths to master robotics" />
      </Head>

      <Header />
      <ModeSelector currentMode="student" setMode={() => {}} />

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2 text-gray-900 dark:text-white">
            Learning Paths
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
            Choose a structured learning path to master robotics concepts
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {learningPaths.map((path, index) => (
              <div key={index} className="card p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {path.title}
                  </h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    path.level === 'Beginner' 
                      ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200' 
                      : path.level === 'Intermediate'
                      ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200'
                      : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                  }`}>
                    {path.level}
                  </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {path.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {path.duration}
                  </span>
                  <Link 
                    href={path.href}
                    className="btn btn-primary text-sm"
                  >
                    Start Path
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}