import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/__docusaurus/debug',
    component: ComponentCreator('/__docusaurus/debug', '5ff'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/config',
    component: ComponentCreator('/__docusaurus/debug/config', '5ba'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/content',
    component: ComponentCreator('/__docusaurus/debug/content', 'a2b'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/globalData',
    component: ComponentCreator('/__docusaurus/debug/globalData', 'c3c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/metadata',
    component: ComponentCreator('/__docusaurus/debug/metadata', '156'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/registry',
    component: ComponentCreator('/__docusaurus/debug/registry', '88c'),
    exact: true
  },
  {
    path: '/__docusaurus/debug/routes',
    component: ComponentCreator('/__docusaurus/debug/routes', '000'),
    exact: true
  },
  {
    path: '/interface',
    component: ComponentCreator('/interface', '9ee'),
    exact: true
  },
  {
    path: '/docs',
    component: ComponentCreator('/docs', '648'),
    routes: [
      {
        path: '/docs',
        component: ComponentCreator('/docs', '6e8'),
        routes: [
          {
            path: '/docs',
            component: ComponentCreator('/docs', '9a2'),
            routes: [
              {
                path: '/docs/beginner/basic-concepts',
                component: ComponentCreator('/docs/beginner/basic-concepts', '9a3'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/beginner/message-types',
                component: ComponentCreator('/docs/beginner/message-types', '997'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/beginner/nodes-topics',
                component: ComponentCreator('/docs/beginner/nodes-topics', 'c11'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/beginner/parameters',
                component: ComponentCreator('/docs/beginner/parameters', '649'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/beginner/ros2-basics-urdu',
                component: ComponentCreator('/docs/beginner/ros2-basics-urdu', '0f5'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/beginner/services-actions',
                component: ComponentCreator('/docs/beginner/services-actions', 'e59'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intermediate/intermediate-patterns',
                component: ComponentCreator('/docs/intermediate/intermediate-patterns', 'b24'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro/getting-started-urdu',
                component: ComponentCreator('/docs/intro/getting-started-urdu', '2bb'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro/introduction',
                component: ComponentCreator('/docs/intro/introduction', 'e91'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/intro/multilingual-concepts',
                component: ComponentCreator('/docs/intro/multilingual-concepts', 'cec'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/physical-ai/introduction',
                component: ComponentCreator('/docs/physical-ai/introduction', '80a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/physical-ai/locomotion',
                component: ComponentCreator('/docs/physical-ai/locomotion', '938'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/robotic-digital-twin/',
                component: ComponentCreator('/docs/robotic-digital-twin/', 'fe8'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorials/navigation-tutorial',
                component: ComponentCreator('/docs/tutorials/navigation-tutorial', '71a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/docs/tutorials/publisher-tutorial',
                component: ComponentCreator('/docs/tutorials/publisher-tutorial', '65d'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '/',
    component: ComponentCreator('/', 'fd5'),
    exact: true
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
