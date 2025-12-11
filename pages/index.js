import Head from 'next/head';
import Link from 'next/link';
import Header from '../components/Header';
import ModeSelector from '../components/ModeSelector';
import Footer from '../components/Footer';
import { useState } from 'react';
import { useTheme } from '../components/ThemeContext';

export default function Home() {
  const [mode, setMode] = useState('student');
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>RoboText AI - Robotics Textbook</title>
        <meta name="description" content="Educational robotics textbook with ROS2/Python examples, Gazebo/Isaac simulations, and multilingual content" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header theme={theme} toggleTheme={toggleTheme} />
      <ModeSelector currentMode={mode} setMode={setMode} />

      <main className="flex-grow container mx-auto px-4 py-12">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            Master Robotics with <span className="text-dark-accent dark:text-light-accent">RoboText AI</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-10">
            Comprehensive textbook covering ROS2, Python, Gazebo simulations, and Isaac applications with multilingual support.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="card p-6">
              <h3 className="text-xl font-semibold mb-3">Interactive Learning</h3>
              <p>Engage with hands-on examples and simulations to reinforce your understanding.</p>
            </div>
            <div className="card p-6">
              <h3 className="text-xl font-semibold mb-3">Multilingual Support</h3>
              <p>Learn in your preferred language with content available in multiple languages.</p>
            </div>
            <div className="card p-6">
              <h3 className="text-xl font-semibold mb-3">AI-Powered Assistance</h3>
              <p>Get help understanding complex concepts with our AI tutor feature.</p>
            </div>
          </div>

          <div className="space-y-4">
            <Link href="/chapter/ch1" className="btn btn-primary inline-block px-8 py-3 text-lg">
              Start Learning
            </Link>
            <p className="text-gray-500 dark:text-gray-400">
              Chapter 1: Introduction to ROS2 Robotics
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}