// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Getting Started',
      collapsible: true,
      collapsed: false,
      items: [
        'intro/introduction',
        'intro/multilingual-concepts',
        'intro/getting-started-urdu'
      ],
    },
    {
      type: 'category',
      label: 'ROS2 Fundamentals',
      collapsible: true,
      collapsed: false,
      items: [
        'beginner/basic-concepts',
        'beginner/ros2-basics-urdu',
        {
          type: 'category',
          label: 'Nodes and Communication',
          items: [
            'beginner/nodes-topics',
            'beginner/services-actions',
            'beginner/parameters'
          ]
        },
        {
          type: 'category',
          label: 'Messages and Services',
          items: [
            'beginner/message-types'
          ]
        }
      ],
    },
    {
      type: 'category',
      label: 'Physical AI & Humanoid Robotics',
      collapsible: true,
      collapsed: false,
      items: [
        {
          type: 'category',
          label: 'Module 1: Introduction to Humanoid Robotics',
          items: [
            'physical-ai/introduction'
          ]
        },
        {
          type: 'category',
          label: 'Module 2: The Digital Twin (Gazebo & Unity)',
          items: [
            'robotic-digital-twin/index'
          ]
        },
        {
          type: 'category',
          label: 'Module 3: Locomotion and Control',
          items: [
            'physical-ai/locomotion'
          ]
        }
      ],
    },
    {
      type: 'category',
      label: 'Advanced Concepts',
      collapsible: true,
      collapsed: true,
      items: [
        'intermediate/intermediate-patterns'
      ],
    },
    {
      type: 'category',
      label: 'Practical Tutorials',
      collapsible: true,
      collapsed: false,
      items: [
        'tutorials/navigation-tutorial',
        'tutorials/publisher-tutorial'
      ],
    }
  ],
};

module.exports = sidebars;