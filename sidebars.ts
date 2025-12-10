// import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// /**
//  * The sidebars object allows you to group docs into logical sections.
//  * This configuration is the single source of truth for the site's navigation structure.
//  */
// const sidebars: SidebarsConfig = {
//   // The main sidebar for the curriculum documentation.
//   docsSidebar: [
//     {
//       type: 'doc',
//       id: 'intro', // Links to docs/intro.md
//     },
//     {
//       type: 'category',
//       label: 'Module 1: Fundamentals',
//       link: {
//         type: 'generated-index',
//         title: 'Module 1: Fundamentals',
//         description: 'Explore the theoretical grounding of robotics.',
//       },
//       items: [
//         '01-fundamentals/theory',
//         '01-fundamentals/sensor-systems',
//         '01-fundamentals/ros2-basics',
//       ],
//     },
//     {
//       type: 'category',
//       label: 'Module 2: Digital Twins',
//       link: {
//         type: 'generated-index',
//         title: 'Module 2: Digital Twins',
//         description: 'Learn about simulation and virtual environments.',
//       },
//       items: [
//         '02-simulation/gazebo-unity',
//         '02-simulation/urdf-sdf',
//       ],
//     },
//     {
//       type: 'category',
//       label: 'Module 3: Advanced Embodied AI',
//       link: {
//         type: 'generated-index',
//         title: 'Module 3: Advanced Embodied AI',
//         description: 'Dive into the NVIDIA Isaac Platform.',
//       },
//       items: [
//         '03-advanced-ai/nvidia-isaac',
//         '03-advanced-ai/vslam',
//         '03-advanced-ai/sim-to-real',
//       ],
//     },
//     {
//       type: 'category',
//       label: 'Module 4: VLA & Capstone',
//       link: {
//         type: 'generated-index',
//         title: 'Module 4: VLA & Capstone',
//         description: 'Focus on Vision-Language-Action pipelines and the final project.',
//       },
//       items: [
//         '04-capstone/vla-llm-integration',
//         '04-capstone/final-project',
//       ],
//     },
//     {
//       type: 'doc',
//       id: 'assessments', // Links to docs/assessments.md
//     },
//     {
//       type: 'category',
//       label: 'Hardware & Lab Infrastructure',
//       link: {
//         type: 'generated-index',
//         title: 'Hardware & Lab Infrastructure',
//         description: 'Guides for setting up your development environment.',
//       },
//       items: [
//         'hardware-guide/workstation-specs',
//         'hardware-guide/jetson-orin',
//         'hardware-guide/onprem-vs-cloud',
//       ],
//     },
//   ],
// };

// export default sidebars;

const sidebars = {
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Fundamentals',
      items: [
        'fundamentals/ros2-basics',
        'fundamentals/sensor-systems',
        'fundamentals/theory',
      ],
    },

    {
      type: 'category',
      label: 'Simulation',
      items: [
        'simulation/gazebo-unity',
        'simulation/urdf-sdf',
      ],
    },

    {
      type: 'category',
      label: 'Advanced AI',
      items: [
        'advanced-ai/nvidia-isaac',
        'advanced-ai/sim-to-real',
        'advanced-ai/vslam',
      ],
    },

    {
      type: 'category',
      label: 'Capstone',
      items: [
        'capstone/final-project',
        'capstone/vla-llm-integration',
      ],
    },
  ],
};

export default sidebars;
