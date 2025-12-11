// pages/api/mock-rag.js
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { text } = req.body;

  // Simulate processing delay
  await new Promise(resolve => setTimeout(resolve, 600));

  // Mock response based on the input text
  const mockResponses = [
    `Based on the selected text "${text.substring(0, 30)}...", I can provide more detailed information about this concept. The Robot Operating System (ROS) is a flexible framework for writing robot software. It provides services designed for a heterogeneous computer cluster, including hardware abstraction, device drivers, libraries, visualizers, message-passing, package management, and more.`,
    `The text "${text.substring(0, 30)}..." refers to an important concept in robotics. In ROS2, nodes communicate through topics, services, and actions. Understanding these communication patterns is crucial for developing effective robotic applications.`,
    `Regarding "${text.substring(0, 30)}...", this is a fundamental aspect of ROS2 architecture. The system is designed to be language-independent, allowing nodes written in different programming languages to communicate seamlessly.`
  ];

  const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];

  res.status(200).json({
    answer: randomResponse
  });
}