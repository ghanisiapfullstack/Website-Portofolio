// Selected projects for the Projects section.
// Drop screenshots into /public/projects/ — image paths below match real files.

export const projects = [
  {
    id: 'faceattend',
    number: '01',
    title: 'FaceAttend',
    tagline: 'Intelligent Attendance System',
    description:
      'Real-time classroom attendance system using face recognition. Powered by InsightFace ArcFace embeddings with smile-trigger capture, role-based access for admin, lecturers, and students, plus a live analytics dashboard.',
    tech: [
      'React',
      'FastAPI',
      'PostgreSQL',
      'InsightFace',
      'MediaPipe',
      'JWT',
    ],
    images: [
      '/projects/Faceattend1.png',
      '/projects/Faceattend2.png',
      '/projects/Faceattend3.png',
      '/projects/Faceattend4.png',
      '/projects/Faceattend5.png',
      '/projects/Faceattend6.png',
      '/projects/Faceattend7.png',
      '/projects/Faceattend8.png',
      '/projects/Faceattend9.png',
      '/projects/Faceattend10.png',
    ],
    repoUrl: 'https://github.com/ghanisiapfullstack/Face-Attend',
    linkLabel: 'View Source Code',
    linkType: 'github',
  },
  {
    id: 'tbc-detector',
    number: '02',
    title: 'TBC Detector',
    tagline: 'Tuberculosis Screening from Chest X-rays',
    description:
      'AI-powered tuberculosis screening from chest X-rays using EfficientNetB0 transfer learning. Achieved 98.4% validation accuracy with a tuned threshold for high sensitivity. Full-stack web app with FastAPI inference and Docker Compose orchestration.',
    tech: [
      'Python',
      'TensorFlow',
      'EfficientNet',
      'FastAPI',
      'React',
      'Docker',
    ],
    images: [
      '/projects/TBC1.png',
      '/projects/TBC2.png',
    ],
    repoUrl: 'https://github.com/ghanisiapfullstack/TBC-Detector',
    linkLabel: 'View Source Code',
    linkType: 'github',
  },
  {
    id: 'fakenews-mlops',
    number: '03',
    title: 'FakeNews MLOps Pipeline',
    tagline: 'End-to-end Misinformation Detection',
    description:
      'End-to-end misinformation detection pipeline trained on the ISOT dataset. 98.5% test accuracy using TF-IDF + Logistic Regression, served as a containerized Flask + Gunicorn web service for reproducible single-command deploys.',
    tech: [
      'Python',
      'Scikit-Learn',
      'NLTK',
      'Flask',
      'Gunicorn',
      'Docker',
    ],
    images: [
      '/projects/fake-news.png',
    ],
    repoUrl: 'https://github.com/ghanisiapfullstack/FakeNews-MLOps-Pipeline',
    linkLabel: 'View Source Code',
    linkType: 'github',
  },
  {
    id: 'clash-of-bang',
    number: '04',
    title: 'Clash of Bang',
    tagline: 'Web-based HCI Lab Project',
    description:
      'Interactive web experience built for an HCI coursework lab. Focused on responsive layouts, micro-interactions, and clean front-end fundamentals using vanilla HTML, CSS, and JavaScript.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    images: [
      '/projects/ClashofBang.png',
    ],
    repoUrl: 'https://github.com/ghanisiapfullstack/Clash-Of-Bang',
    linkLabel: 'View Source Code',
    linkType: 'github',
  },
  {
    id: 'carbonova',
    number: '05',
    title: 'CARBONOVA',
    tagline: 'Sustainability App · UI/UX Prototype',
    description:
      'High-fidelity Figma prototype exploring a sustainability and carbon-tracking experience. Covers user flow, design system, and interactive transitions in an end-to-end clickable mockup.',
    tech: ['Figma', 'UI/UX', 'Design System', 'Prototyping'],
    images: [
      '/projects/carbonova-mockup.png',
    ],
    repoUrl:
      'https://www.figma.com/proto/u54YkAUQY8tO3f4ESBKzeN/CARBONOVA?node-id=218-1008&t=mFaFx2ZnJnKV2nai-1&starting-point-node-id=218%3A1008',
    linkLabel: 'View Prototype',
    linkType: 'figma',
  },
  {
    id: 'burncup',
    number: '06',
    title: 'BurnCup 2026',
    tagline: 'Competition Registration Platform',
    description:
      'Full-stack web platform for BurnCup 2026, BINUS University Bekasi\'s annual multi-category competition event. Covers Sport, E-Sport, and Creative categories with 15+ sub-competitions. Features competition browsing, team registration, participant dashboard, and an admin panel for managing registrations. Built with React + TypeScript on the frontend, integrated with a REST API backend, and deployed to production at burncup.com.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Axios', 'React Router'],
    images: [],
    repoUrl: 'https://github.com/LevArc/BurnCup2026_FE',
    linkLabel: 'View Live Site',
    linkType: 'live',
    liveUrl: 'https://www.burncup.com/',
  },
];
