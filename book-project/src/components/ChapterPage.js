import React, { useState, useEffect } from 'react';
import { FaCode, FaRobot, FaQuestionCircle, FaCheckCircle, FaLock, FaUnlock, FaArrowUp, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import Link from '@docusaurus/Link';

const ChapterPage = () => {
  const [currentMode] = useState('student'); // This will be set by Navbar
  const [activeSection, setActiveSection] = useState(0);
  const [completedSections, setCompletedSections] = useState(new Set());
  const [quizAnswers, setQuizAnswers] = useState({});
  const [submittedQuiz, setSubmittedQuiz] = useState({});
  const [showToc, setShowToc] = useState(true); // For mobile TOC toggle

  // Sample chapter data
  const chapter = {
    title: "Introduction to ROS2 Robotics",
    description: "Learn the fundamentals of Robot Operating System 2 for autonomous robotics applications",
    sections: [
      {
        id: 0,
        title: "What is ROS2?",
        content: `
          <p>ROS (Robot Operating System) 2 is a flexible framework for writing robot software. It is a collection of tools, libraries, and conventions that aim to simplify the task of creating complex and robust robot behavior across a wide variety of robot platforms.</p>
          <p>Unlike traditional operating systems, ROS2 provides services designed for a heterogeneous computer cluster such as hardware abstraction, device drivers, libraries, visualizers, message-passing, package management, and more.</p>
        `,
        codeExample: `
          # ROS2 Publisher Example
          import rclpy
          from rclpy.node import Node
          from std_msgs.msg import String

          class MinimalPublisher(Node):
              def __init__(self):
                  super().__init__('minimal_publisher')
                  self.publisher = self.create_publisher(String, 'topic', 10)

              def publish_message(self, msg):
                  self.publisher.publish(msg)
        `,
        quiz: {
          question: "What does ROS2 stand for?",
          options: ["Robot Operating System 2", "Robotic Open Source 2", "Robotic Operating Software 2", "Robot Operation System 2"],
          answer: 0
        }
      },
      {
        id: 1,
        title: "Nodes and Topics",
        content: `
          <p>Nodes are processes that perform computation. In ROS2, nodes are written using client libraries such as rclpy (Python) or rclcpp (C++). Nodes can publish or subscribe to messages.</p>
          <p>Topics are named buses over which nodes exchange messages. Nodes that send messages to a topic are called publishers, and nodes that receive messages are called subscribers.</p>
        `,
        codeExample: `
          # ROS2 Subscriber Example
          import rclpy
          from rclpy.node import Node
          from std_msgs.msg import String

          class MinimalSubscriber(Node):
              def __init__(self):
                  super().__init__('minimal_subscriber')
                  self.subscription = self.create_subscription(
                      String,
                      'topic',
                      self.listener_callback,
                      10)

              def listener_callback(self, msg):
                  self.get_logger().info(f'I heard: {msg.data}')
        `,
        quiz: {
          question: "What are the two main types of nodes in ROS2?",
          options: ["Publishers and Subscribers", "Servers and Clients", "Masters and Slaves", "Inputs and Outputs"],
          answer: 0
        }
      },
      {
        id: 2,
        title: "Services and Actions",
        content: `
          <p>Besides topics, ROS2 provides services for remote procedure calls (RPCs). Services use a request/response model instead of the publish/subscribe model of topics.</p>
          <p>Actions are another communication pattern in ROS2 that allows for long-running tasks with feedback and goal preemption.</p>
        `,
        codeExample: `
          # ROS2 Service Example
          import rclpy
          from rclpy.node import Node
          from example_interfaces.srv import AddTwoInts

          class MinimalService(Node):
              def __init__(self):
                  super().__init__('minimal_service')
                  self.srv = self.create_service(AddTwoInts, 'add_two_ints', self.add_two_ints_callback)

              def add_two_ints_callback(self, request, response):
                  response.sum = request.a + request.b
                  return response
        `,
        quiz: {
          question: "What communication pattern do ROS2 services use?",
          options: ["Publish/Subscribe", "Request/Response", "Synchronous", "Asynchronous"],
          answer: 1
        }
      }
    ]
  };

  const handleSectionComplete = (sectionId) => {
    const newCompleted = new Set(completedSections);
    newCompleted.add(sectionId);
    setCompletedSections(newCompleted);
  };

  const handleQuizSubmit = (sectionId, selectedOption) => {
    const newQuizAnswers = { ...quizAnswers, [sectionId]: selectedOption };
    setQuizAnswers(newQuizAnswers);

    const newSubmittedQuiz = { ...submittedQuiz, [sectionId]: true };
    setSubmittedQuiz(newSubmittedQuiz);

    if (selectedOption === chapter.sections[sectionId].quiz.answer) {
      handleSectionComplete(sectionId);
    }
  };

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="charcoal-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Table of Contents */}
          <div className={`${showToc ? 'block' : 'hidden'} lg:block lg:w-1/4`}>
            <div className="card sticky top-24">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-accent-green-400 flex items-center">
                  <FaCode className="mr-2" /> Chapter Contents
                </h2>
                <button
                  className="lg:hidden text-charcoal-400 hover:text-accent-green-400"
                  onClick={() => setShowToc(!showToc)}
                >
                  {showToc ? <FaChevronUp /> : <FaChevronDown />}
                </button>
              </div>
              <ul className="space-y-2">
                {chapter.sections.map((section, index) => (
                  <li key={section.id}>
                    <button
                      onClick={() => {
                        setActiveSection(index);
                        if (window.innerWidth < 1024) setShowToc(false); // Close TOC on mobile when section selected
                      }}
                      className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-all ${
                        activeSection === index
                          ? 'bg-accent-green-600 text-charcoal-900'
                          : 'text-charcoal-200 hover:bg-charcoal-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{section.title}</span>
                        {completedSections.has(index) ? (
                          <FaCheckCircle className="text-accent-green-400" />
                        ) : (
                          <FaLock className="text-charcoal-500" />
                        )}
                      </div>
                    </button>
                  </li>
                ))}
              </ul>

              {/* Progress indicator */}
              <div className="mt-6">
                <div className="flex justify-between text-sm text-charcoal-400 mb-1">
                  <span>Progress</span>
                  <span>{completedSections.size}/{chapter.sections.length} completed</span>
                </div>
                <div className="w-full bg-charcoal-700 rounded-full h-2">
                  <div
                    className="bg-accent-green-500 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${(completedSections.size / chapter.sections.length) * 100}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:w-3/4">
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-accent-green-400 mb-2">{chapter.title}</h1>
              <p className="text-charcoal-300">{chapter.description}</p>
            </div>

            {chapter.sections.map((section, index) => (
              <div
                key={section.id}
                className={`transition-all duration-500 ${activeSection === index ? 'block' : 'hidden'}`}
              >
                <div className="card mb-6 animate-fade-in">
                  <div className="flex justify-between items-start mb-4">
                    <h2 className="text-2xl font-bold text-accent-green-400">{section.title}</h2>
                    <button
                      className="lg:hidden text-sm text-charcoal-400 hover:text-accent-green-400 flex items-center"
                      onClick={() => setShowToc(!showToc)}
                    >
                      TOC {showToc ? <FaChevronUp className="ml-1" /> : <FaChevronDown className="ml-1" />}
                    </button>
                  </div>

                  <div
                    className="prose prose-invert prose-lg text-charcoal-200 mb-6"
                    dangerouslySetInnerHTML={{ __html: section.content }}
                  />

                  {/* Code Example */}
                  <div className="bg-charcoal-900 rounded-lg p-4 mb-6 border border-charcoal-700 relative">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-accent-blue-400 font-mono text-sm">ROS2 Code Example</h3>
                      <button
                        className="text-charcoal-400 hover:text-accent-green-400 text-sm flex items-center"
                        onClick={() => navigator.clipboard.writeText(section.codeExample)}
                      >
                        <FaCode className="mr-1" /> Copy Code
                      </button>
                    </div>
                    <pre className="text-sm text-accent-green-300 overflow-x-auto">
                      <code>{section.codeExample}</code>
                    </pre>
                  </div>

                  {/* Quiz Section - Only visible in Student Mode */}
                  {currentMode === 'student' && (
                    <div className="mt-8 pt-6 border-t border-charcoal-700">
                      <div className="flex items-center mb-4">
                        <FaQuestionCircle className="text-accent-blue-400 mr-2" />
                        <h3 className="text-xl font-semibold text-accent-blue-400">Knowledge Check</h3>
                      </div>
                      <p className="text-charcoal-200 mb-4">{section.quiz.question}</p>

                      <div className="space-y-3">
                        {section.quiz.options.map((option, optIndex) => (
                          <div key={optIndex} className="flex items-center">
                            <input
                              type="radio"
                              id={`quiz-${index}-${optIndex}`}
                              name={`quiz-${index}`}
                              value={optIndex}
                              onChange={() => handleQuizSubmit(index, optIndex)}
                              disabled={submittedQuiz[index]}
                              className="mr-3 h-4 w-4 text-accent-green-500 focus:ring-accent-green-500"
                            />
                            <label
                              htmlFor={`quiz-${index}-${optIndex}`}
                              className="text-charcoal-200 cursor-pointer"
                            >
                              {option}
                            </label>
                          </div>
                        ))}
                      </div>

                      {submittedQuiz[index] && (
                        <div className={`mt-4 p-3 rounded ${
                          quizAnswers[index] === section.quiz.answer
                            ? 'bg-green-900/30 border border-green-700'
                            : 'bg-red-900/30 border border-red-700'
                        }`}>
                          <p className={`${
                            quizAnswers[index] === section.quiz.answer
                              ? 'text-green-400'
                              : 'text-red-400'
                          }`}>
                            {quizAnswers[index] === section.quiz.answer
                              ? 'Correct! Well done.'
                              : 'Incorrect. Try again or review the content.'}
                          </p>
                        </div>
                      )}
                    </div>
                  )}

                  {/* AI Tutor Section - Only visible in Tutor Mode */}
                  {currentMode === 'tutor' && (
                    <div className="mt-8 pt-6 border-t border-charcoal-700">
                      <div className="flex items-center mb-4">
                        <FaRobot className="text-accent-blue-400 mr-2" />
                        <h3 className="text-xl font-semibold text-accent-blue-400">AI Tutor Insights</h3>
                      </div>
                      <div className="bg-charcoal-800/50 rounded-lg p-4 border border-accent-blue-500/30">
                        <p className="text-accent-blue-300">
                          This concept is fundamental to ROS2 architecture. Nodes and topics form the backbone of
                          communication in ROS2 systems. Understanding the publish/subscribe pattern is crucial
                          for developing distributed robotic applications.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Navigation for sections */}
                  <div className="flex flex-col sm:flex-row justify-between gap-4 mt-8 pt-6 border-t border-charcoal-700">
                    <div>
                      {index > 0 && (
                        <button
                          onClick={() => setActiveSection(index - 1)}
                          className="btn-secondary flex items-center"
                        >
                          ← Previous
                        </button>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {index < chapter.sections.length - 1 && (
                        <button
                          onClick={() => setActiveSection(index + 1)}
                          className="btn-primary flex items-center"
                        >
                          Next →
                        </button>
                      )}
                      {index === chapter.sections.length - 1 && !completedSections.has(index) && (
                        <button
                          onClick={() => handleSectionComplete(index)}
                          className="btn-accent flex items-center"
                        >
                          Mark Complete
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Scroll to top button */}
            <button
              onClick={scrollToTop}
              className="fixed bottom-6 right-20 bg-accent-green-600 hover:bg-accent-green-700 text-charcoal-900 p-3 rounded-full shadow-lg transition-all duration-300 neon-border z-40 hidden lg:block"
              aria-label="Scroll to top"
            >
              <FaArrowUp />
            </button>
          </div>
        </div>

        {/* Floating TOC toggle for mobile */}
        <button
          className="fixed bottom-6 right-6 lg:hidden bg-accent-green-600 hover:bg-accent-green-700 text-charcoal-900 p-3 rounded-full shadow-lg transition-all duration-300 neon-border z-40 flex lg:hidden"
          onClick={() => setShowToc(!showToc)}
          aria-label="Toggle table of contents"
        >
          <FaCode />
        </button>
      </div>
    </div>
  );
};

export default ChapterPage;