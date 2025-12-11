import Head from 'next/head';
import { useState, useEffect } from 'react';
import Header from '../../components/Header';
import ModeSelector from '../../components/ModeSelector';
import SidebarTOC from '../../components/SidebarTOC';
import ReadingCanvas from '../../components/ReadingCanvas';
import RAGDock from '../../components/RAGDock';
import Footer from '../../components/Footer';

import { useTheme } from '../../components/ThemeContext';

export default function ChapterPage({ initialFrontMatter, initialContent, currentChapterIndex: initialChapterIndex }) {
  const [mode, setMode] = useState('student');
  const [isRagDockOpen, setIsRagDockOpen] = useState(false);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(initialChapterIndex);
  const [frontMatter, setFrontMatter] = useState(() => initialFrontMatter || { title: 'Loading...', subtitle: 'Please wait' });
  const [content, setContent] = useState(() => initialContent || '<p>Loading content...</p>');
  const [selectedText, setSelectedText] = useState('');

  const { theme, toggleTheme } = useTheme();

  // Handle custom event from ReadingCanvas
  useEffect(() => {
    const handleRagEvent = (event) => {
      setSelectedText(event.detail.selectedText);
      setIsRagDockOpen(true);
    };

    window.addEventListener('openRagDockWithText', handleRagEvent);

    return () => {
      window.removeEventListener('openRagDockWithText', handleRagEvent);
    };
  }, []);

  // Toggle RAG dock
  const toggleRagDock = () => {
    setIsRagDockOpen(!isRagDockOpen);
  };

  // Ensure frontMatter and content are defined before render
  if (!frontMatter || !content) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-dark-surface">
        <p className="text-lg">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-dark-surface">
      <Head>
        <title>{frontMatter.title} - RoboText AI</title>
        <meta name="description" content={frontMatter.subtitle} />
      </Head>

      <Header theme={theme} toggleTheme={toggleTheme} />
      <ModeSelector currentMode={mode} setMode={setMode} />

      <div className="container mx-auto px-4 py-6 flex-grow">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - visible on large screens and up */}
          <div className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-6">
              <SidebarTOC currentChapterIndex={currentChapterIndex} />
            </div>
          </div>

          {/* Main content */}
          <div className="flex-grow max-w-4xl mx-auto w-full">
            <ReadingCanvas
              content={content}
              title={frontMatter.title}
              subtitle={frontMatter.subtitle}
            />
          </div>

          {/* RAG Dock - visible on medium screens and up */}
          <div className="hidden md:block w-80 flex-shrink-0">
            <div className="sticky top-6">
              <div className="card p-4 h-full bg-white dark:bg-dark-surface rounded-lg border border-gray-100 dark:border-gray-800 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white">AI Assistant</h3>
                  <button
                    onClick={toggleRagDock}
                    className="p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                    aria-label="Close AI chat"
                  >
                    ✕
                  </button>
                </div>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  Ask questions about the content you're reading. Select text and click "Ask AI" to get explanations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile RAG Chat FAB */}
      <button
        onClick={toggleRagDock}
        className="fixed bottom-6 right-6 bg-dark-accent dark:bg-light-accent text-white p-3 rounded-full shadow-lg z-40 lg:hidden"
        aria-label="Open AI assistant"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      </button>

      {/* RAGDock component */}
      <RAGDock
        isOpen={isRagDockOpen}
        onClose={toggleRagDock}
        selectedText={selectedText}
      />

      {/* Mobile sidebar (hamburger) */}
      <div className="lg:hidden fixed bottom-20 right-6 z-40">
        <button
          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 p-2 rounded-full shadow-lg"
          aria-label="Toggle table of contents"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      <Footer />
    </div>
  );
}

export async function getServerSideProps({ params }) {
  const { slug } = params;
  const locale = 'en'; // Default to English

  try {
    // Fetch available slugs to determine the chapter index
    const slugsResponse = await fetch(`${process.env.BASE_URL || 'http://localhost:3000'}/api/mdx-slugs`);
    const slugs = await slugsResponse.json();

    // Find the index of the current slug
    const currentChapterIndex = slugs.indexOf(slug);

    // Fetch MDX content from API route
    const response = await fetch(`${process.env.BASE_URL || 'http://localhost:3000'}/api/mdx-content?slug=${slug}&locale=${locale}`);
    const result = await response.json();

    // Check if the API returned an error
    if (result.error && response.status !== 200) {
      return {
        notFound: true,
      };
    }

    return {
      props: {
        initialFrontMatter: result.frontMatter || { title: 'Chapter Not Found', subtitle: 'The requested chapter does not exist' },
        initialContent: result.content || '<p>The content could not be loaded.</p>',
        currentChapterIndex,
      },
    };
  } catch (error) {
    console.error(`Error loading MDX content for slug: ${slug}`, error);
    return {
      props: {
        initialFrontMatter: { title: 'Error Loading Chapter', subtitle: 'There was an error loading this chapter' },
        initialContent: '<p>There was an error loading this chapter. Please try again later.</p>',
        currentChapterIndex: 0,
      },
    };
  }
}