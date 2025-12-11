import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';
import ModeSelector from '../components/ModeSelector';
import Footer from '../components/Footer';
import { useTheme } from '../components/ThemeContext';

export default function Resources() {
  const { theme } = useTheme();

  const resources = [
    {
      title: 'Documentation',
      description: 'Complete ROS2, Python, and simulation documentation',
      type: 'Documentation',
      href: '/chapter/ch1'
    },
    {
      title: 'Tutorials',
      description: 'Step-by-step tutorials for all skill levels',
      type: 'Tutorial',
      href: '/chapter/ch1'
    },
    {
      title: 'Code Examples',
      description: 'Ready-to-use code examples for robotics projects',
      type: 'Code',
      href: '/chapter/ch1'
    },
    {
      title: 'Community',
      description: 'Connect with other robotics enthusiasts',
      type: 'Community',
      href: '/chapter/ch1'
    },
    {
      title: 'Research Papers',
      description: 'Latest research in robotics and AI',
      type: 'Research',
      href: '/chapter/ch1'
    },
    {
      title: 'Tools & Libraries',
      description: 'Collection of useful robotics tools and libraries',
      type: 'Tool',
      href: '/chapter/ch1'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-dark-surface">
      <Head>
        <title>Resources - RoboText AI</title>
        <meta name="description" content="Comprehensive robotics learning resources" />
      </Head>

      <Header />
      <ModeSelector currentMode="student" setMode={() => {}} />

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2 text-gray-900 dark:text-white">
            Resources
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-10">
            Essential resources to enhance your robotics learning
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {resources.map((resource, index) => (
              <div key={index} className="card p-6">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {resource.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {resource.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded">
                    {resource.type}
                  </span>
                  <Link 
                    href={resource.href}
                    className="btn btn-outline text-sm"
                  >
                    Explore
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