import { Rocket, Zap, Bot, Globe, MessageSquare, Layers } from 'lucide-react'

export const projects = [
  {
    id: 'proj-1',
    title: 'VeloxRentals Platform',
    category: 'Full-Stack Web App',
    difficulty: 'advanced',
    shortDesc: 'Full-stack vehicle rental system with real-time availability, dynamic maps, and admin dashboard.',
    description: 'VeloxRentals is a comprehensive vehicle rental management system designed to streamline both the customer booking experience and the administrative workflow. Built with the MERN stack, it features seamless payment integrations, real-time vehicle tracking via interactive maps, and detailed analytics for fleet management. The focus was on delivering a highly performant and visually stunning interface.',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Tailwind CSS', 'Leaflet', 'Recharts'],
    gradient: 'linear-gradient(135deg,#7c3aed,#06b6d4)',
    color: '#7c3aed',
    icon: <Rocket className="w-12 h-12 text-white" />,
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=600&auto=format&fit=crop',
    features: [
      'Real-time vehicle availability tracking',
      'Advanced filtering and search with map view',
      'Unified admin dashboard for bookings and fleet management',
      'Secure payment gateway integration'
    ],
    links: {
      live: 'https://veloxrentals.example.com',
      github: 'https://github.com/abhinav/veloxrentals'
    },
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop'
    ]
  },
  {
    id: 'proj-2',
    title: 'IntelResolve CMS',
    category: 'Enterprise Software',
    difficulty: 'intermediate',
    shortDesc: 'Complaint management system with role-based access, real-time notifications, and analytics.',
    description: 'IntelResolve is a scalable Complaint Management System (CMS) tailored for modern enterprises. It provides a structured pipeline for tracking, categorizing, and resolving customer complaints. By incorporating role-based access control and live notification sockets, the system ensures swift communication between departments. The premium UI enhances the mundane task of complaint tracking into an intuitive experience.',
    technologies: ['React', 'Express', 'PostgreSQL', 'Socket.io', 'Figma', 'Prisma'],
    gradient: 'linear-gradient(135deg,#ec4899,#f59e0b)',
    color: '#ec4899',
    icon: <Zap className="w-12 h-12 text-white" />,
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
    features: [
      'Multi-tier role-based access control (Admin, Agent, User)',
      'Live websocket notifications for ticket updates',
      'Automated routing of complaints based on category',
      'Detailed resolution analytics and SLA tracking'
    ],
    links: {
      live: 'https://intelresolve.example.com',
      github: 'https://github.com/abhinav/intelresolve'
    },
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop'
    ]
  },
  {
    id: 'proj-3',
    title: 'AI Portfolio Analytics',
    category: 'Data Engineering & ML',
    difficulty: 'advanced',
    shortDesc: 'Intelligent dashboard that tracks portfolio performance using ML-based predictions.',
    description: 'This AI-powered analytics dashboard is built to help investors predict and visualize their portfolio performance. Leveraging Python and TensorFlow on the backend, it continuously ingests market data and applies predictive models to forecast trends. The frontend provides a beautifully sleek dark-mode interface to interact with heavily complex data points effortlessly.',
    technologies: ['Python', 'FastAPI', 'TensorFlow', 'React', 'D3.js', 'Pandas'],
    gradient: 'linear-gradient(135deg,#10b981,#3b82f6)',
    color: '#10b981',
    icon: <Bot className="w-12 h-12 text-white" />,
    image: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=600&auto=format&fit=crop',
    features: [
      'Machine Learning driven price predictions',
      'Interactive financial charting using D3.js',
      'Real-time market data ingestion pipeline',
      'Customizable portfolio risk assessment metrics'
    ],
    links: {
      live: 'https://aianalytics.example.com',
      github: 'https://github.com/abhinav/ai-portfolio'
    },
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop'
    ]
  },
  {
    id: 'proj-4',
    title: 'WeatherSphere App',
    category: 'Frontend Integration',
    difficulty: 'beginner',
    shortDesc: 'Elegant weather dashboard featuring location detection, radar maps, and localized reports.',
    description: 'WeatherSphere is an elegant weather portal connecting with the OpenWeather API. It includes custom location detection, historical search lists, and full-featured detail forecasts. The user interface features glassmorphism with fluid animated state components changing depending on active weather conditions.',
    technologies: ['React', 'Tailwind CSS', 'OpenWeather API', 'Leaflet', 'Framer Motion'],
    gradient: 'linear-gradient(135deg,#60a5fa,#3b82f6)',
    color: '#3b82f6',
    icon: <Globe className="w-12 h-12 text-white" />,
    image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?q=80&w=600&auto=format&fit=crop',
    features: [
      'Live weather forecast tracking with geolocation',
      'Interactive radar mapping overlay using Leaflet',
      'Detailed 7-day extended timeline reports',
      'Custom user display units using LocalStorage persistence'
    ],
    links: {
      live: 'https://weathersphere.example.com',
      github: 'https://github.com/abhinav/weathersphere'
    },
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop'
    ]
  },
  {
    id: 'proj-5',
    title: 'DevChat Workspace',
    category: 'WebSockets & Chat',
    difficulty: 'intermediate',
    shortDesc: 'A real-time team chat client with syntax highlighting, threads, and workspace rooms.',
    description: 'DevChat is an instant messaging and productivity workspace for software teams. Integrated with Firebase Firestore, it supports channel organization, rich text messaging, code compilers preview, and system notifications. The theme is styled after developer consoles to deliver a premium work focus.',
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'PrismJS', 'Context API'],
    gradient: 'linear-gradient(135deg,#f59e0b,#ef4444)',
    color: '#f59e0b',
    icon: <MessageSquare className="w-12 h-12 text-white" />,
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=600&auto=format&fit=crop',
    features: [
      'Real-time messages sync with thread replies',
      'Live syntax highlighted code blocks previewer',
      'GitHub OAuth and standard email Authentication',
      'Clean developer console styling and fluid panels'
    ],
    links: {
      live: 'https://devchat.example.com',
      github: 'https://github.com/abhinav/devchat'
    },
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop'
    ]
  },
  {
    id: 'proj-6',
    title: 'TaskMaster Dashboard',
    category: 'Productivity Tool',
    difficulty: 'beginner',
    shortDesc: 'Clean task manager dashboard featuring Drag-and-Drop kanban boards and local persistence.',
    description: 'TaskMaster Dashboard is a responsive client-side task organization tool. It implements kanban boards using native HTML5 Drag and Drop events, saves states directly to LocalStorage, and charts productivity rates using visual metrics.',
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Tailwind CSS', 'Framer Motion'],
    gradient: 'linear-gradient(135deg,#10b981,#059669)',
    color: '#10b981',
    icon: <Layers className="w-12 h-12 text-white" />,
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?q=80&w=600&auto=format&fit=crop',
    features: [
      'Interactive kanban lanes with drag-and-drop',
      'Client-side LocalStorage database management',
      'Time elapsed statistics and tracking logs',
      'Fluid custom CSS animations and responsive grid layout'
    ],
    links: {
      live: 'https://taskmaster.example.com',
      github: 'https://github.com/abhinav/taskmaster'
    },
    gallery: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=600&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop'
    ]
  }
]
