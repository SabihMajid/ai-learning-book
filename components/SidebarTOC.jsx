import { useState, useEffect } from 'react';
import { FaLock, FaCheck } from 'react-icons/fa';

const SidebarTOC = ({ currentChapterIndex }) => {
  const [chapters, setChapters] = useState([]);
  const [progress, setProgress] = useState(0); // Will calculate based on actual progress

  useEffect(() => {
    // Fetch available chapters from the API
    const fetchChapters = async () => {
      try {
        const response = await fetch('/api/mdx-slugs');
        const slugs = await response.json();

        // Create chapter data structure from slugs
        const chapterPromises = slugs.map(async (slug, index) => {
          // Extract chapter number from slug (e.g., ch1 -> 1)
          const chapterNumber = parseInt(slug.replace('ch', ''));

          // Fetch the actual chapter data to get the real title
          try {
            const chapterResponse = await fetch(`/api/mdx-content?slug=${slug}&locale=en`);
            const chapterData = await chapterResponse.json();

            // Use the actual title from the MDX frontmatter, fallback to generic if not available
            const title = chapterData.frontMatter?.title || `Chapter ${chapterNumber}: Introduction to Robotics`;

            return {
              id: chapterNumber,
              slug: slug,
              title: title,
              lessons: 5,
              progress: index === 0 ? 100 : 0 // Only first chapter marked as completed for now
            };
          } catch (err) {
            console.error(`Error fetching chapter ${slug}:`, err);
            // Fallback to generic title if API fails
            return {
              id: chapterNumber,
              slug: slug,
              title: `Chapter ${chapterNumber}: Introduction to Robotics`,
              lessons: 5,
              progress: index === 0 ? 100 : 0
            };
          }
        });

        const chapterData = await Promise.all(chapterPromises);
        setChapters(chapterData);

        // Calculate overall progress
        const completed = chapterData.filter(ch => ch.progress === 100).length;
        const totalProgress = Math.round((completed / chapterData.length) * 100);
        setProgress(chapterData.length > 0 ? totalProgress : 0);
      } catch (error) {
        console.error('Error fetching chapters:', error);
        // Fallback to mock data if API fails
        const chapterData = [
          { id: 1, slug: 'ch1', title: 'Chapter 1: Introduction to ROS2', lessons: 5, progress: 100 },
        ];
        setChapters(chapterData);
        setProgress(100);
      }
    };

    fetchChapters();
  }, []);

  return (
    <div className="sidebar-card w-full md:w-80 h-fit sticky top-24">
      <h2 className="font-bold text-lg mb-4">Chapter Contents</h2>

      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium">Course Progress</span>
          <span className="text-sm font-bold">{progress}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-dark-accent dark:bg-light-accent"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <nav className="space-y-2 max-h-[calc(100vh-200px)] overflow-y-auto">
        {chapters.map((chapter, index) => (
          <a
            key={chapter.slug}
            href={`/chapter/${chapter.slug}`}
            className={`block p-3 rounded-lg transition-colors ${
              index === currentChapterIndex
                ? 'bg-blue-100 dark:bg-blue-900/30 border border-blue-300 dark:border-blue-700'
                : 'hover:bg-gray-100 dark:hover:bg-gray-800'
            } ${
              chapter.progress === 100
                ? 'text-green-600 dark:text-green-400'
                : 'text-gray-700 dark:text-gray-300'
            }`}
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-medium">{chapter.title}</h3>
                <p className="text-xs opacity-75">{chapter.lessons} lessons</p>
              </div>
              {chapter.progress === 100 ? (
                <FaCheck className="text-green-500 flex-shrink-0 mt-1" size={14} />
              ) : (
                <FaLock className="text-gray-400 flex-shrink-0 mt-1" size={14} />
              )}
            </div>
            <div className="mt-2 w-full h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${
                  chapter.progress === 100 ? 'bg-green-500' : 'bg-dark-accent dark:bg-light-accent'
                }`}
                style={{ width: `${chapter.progress}%` }}
              ></div>
            </div>
          </a>
        ))}
      </nav>
    </div>
  );
};

export default SidebarTOC;