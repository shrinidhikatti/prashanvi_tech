import vishwaengImg from '../assets/vishwa-cover.png';
import sagarImg from '../assets/sagar2.jpeg';
import preraneImg from '../assets/prerane2.jpeg';
import horoscopeImg from '../assets/horoscope.jpeg';
import shaktiImg from '../assets/shakti.jpeg';
import quickImg from '../assets/quick.png';
import cakeImg from '../assets/mrcake4.png';
import homaImg from '../assets/homa-cover.png';

export const projects = [
    {
      title: 'Vishwa Engineers ERP',
      category: 'Enterprise Solution',
      match: 'Enterspice',
      description: 'A full-stack ERP for a precision foundry — managing work orders, inventory, production, quality & delivery.',
      challenge: 'A foundry needs to coordinate orders, materials, production, quality checks and dispatch across several roles.',
      solution: 'A shared ERP connects those workflows, with role-specific access and tools for work orders, batch tracking, inspection and delivery.',
      gradient: 'linear-gradient(135deg, #FF6B6B 0%, #EE5D6C 100%)',
      url: 'https://erp.vishwaengineers.com/login',
      image: vishwaengImg,
      imagePosition: 'top left',
      features: [
        'Customer Work Orders',
        'Raw Material Inventory',
        'Production Batch Tracking',
        'Foundry Heat Number Assignment',
        'Quality Inspection',
        'Delivery Challans'
      ],
      roles: ['Owner', 'Admin', 'Production Manager', 'Worker', 'Foundry', 'Quality Inspector', 'Store Keeper', 'Purchase Manager', 'Dispatch Manager'],
      techStack: {
        frontend: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'Recharts'],
        backend: ['Node.js', 'Express', 'PostgreSQL (Neon)', 'TypeScript'],
        language: ['TypeScript', 'JavaScript'],
        frameworks: ['React Router DOM', 'TanStack React Query', 'Axios'],
        stateManagement: ['React Query', 'Context API'],
        other: ['JWT Auth', 'bcryptjs', 'PDFKit', 'ExcelJS', 'Nodemailer', 'Vercel', 'Multer']
      }
    },
    {
      title: 'Trade with Sagar',
      category: 'FinTech',
      match: 'Trading Tips',
      description: 'Real-time stock analysis and trading tips platform.',
      gradient: 'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)',
      url: 'https://tradewithsagar.com/',
      image: sagarImg,
      techStack: {
        frontend: ['Next.js 14', 'React 18', 'TypeScript', 'Tailwind CSS', 'Lucide React', 'React Calendar'],
        backend: ['Next.js API Routes', 'Prisma ORM', 'PostgreSQL', 'Node-cron'],
        language: ['TypeScript', 'JavaScript'],
        frameworks: ['Next.js', 'Prisma', 'Jose (JWT)', 'bcryptjs'],
        stateManagement: ['React Hooks', 'useState/useEffect'],
        other: ['Yahoo Finance API', 'Resend Email', 'Axios', 'Vercel', 'date-fns']
      }
    },
    {
      title: 'Prerane Software',
      category: 'EdTech',
      match: 'Education',
      description: 'Educational platform designed to enhance learning experiences.',
      gradient: 'linear-gradient(135deg, #43E97B 0%, #38F9D7 100%)',
      url: 'https://prerane.in/',
      image: preraneImg,
      techStack: {
        frontend: ['Tailwind CSS', 'Font Awesome 6.0', 'Django Templates', 'Vanilla JavaScript'],
        backend: ['Django 4.2+', 'Python 3.x', 'PostgreSQL 14 (Google Cloud SQL)', 'SQLite3'],
        language: ['Python'],
        frameworks: ['Django', 'WhiteNoise', 'openpyxl', 'pandas'],
        stateManagement: ['Django Session Management'],
        other: ['Google Cloud Platform', 'Excel Export', 'Role-Based Access Control', 'Multi-Role System']
      }
    },
    {
      title: 'Horoscopebook',
      category: 'Lifestyle',
      match: 'Astrology',
      description: 'Personalized horoscope and astrology insights application.',
      gradient: 'linear-gradient(135deg, #FA709A 0%, #FEE140 100%)',
      url: 'https://astrovastushrivmjoshi.com/horoscopebook/',
      image: horoscopeImg,
      techStack: {
        frontend: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Font Awesome', 'Google Fonts'],
        backend: ['Node.js', 'Express.js', 'PostgreSQL (Neon)'],
        language: ['JavaScript'],
        frameworks: ['Express.js', 'Multer', 'Nodemailer'],
        paymentGateways: ['Razorpay'],
        other: ['Shiprocket API', 'Google Sheets API', 'EmailJS', 'Render.com', 'Hostinger', 'Helmet', 'CORS']
      }
    },
    {
      title: 'Shakti Kit',
      category: 'E-Commerce',
      match: 'Product',
      description: 'Direct-to-consumer product kit with seamless purchasing flow.',
      gradient: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)',
      url: 'https://astrovastushrivmjoshi.com/shaktikit/',
      image: shaktiImg,
      techStack: {
        frontend: ['React 18', 'TypeScript', 'Vite', 'Tailwind CSS', 'Lucide React', 'React Player'],
        backend: ['Netlify Serverless Functions', 'Node.js', 'esbuild'],
        language: ['TypeScript', 'JavaScript'],
        frameworks: ['React', 'Axios'],
        stateManagement: ['React Hooks'],
        paymentGateways: ['Razorpay'],
        other: ['Shiprocket API', 'Google Tag Manager', 'Meta Pixel', 'Hostinger', 'Netlify']
      }
    },
    {
      title: 'Quickvenue.in',
      category: 'Booking System',
      match: 'Hall Booking',
      description: 'Venue booking platform for events, weddings, and parties.',
      challenge: 'Customers need a clear way to find and book venues for different events.',
      solution: 'A venue booking platform brings discovery, booking and management into one experience.',
      gradient: 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)',
      url: 'https://www.quickvenue.in/',
      image: quickImg,
      techStack: {
        frontend: ['React 19', 'React Router DOM', 'Tailwind CSS', 'Lucide React', 'Recharts', 'Google Maps API'],
        backend: ['Django 5.0', 'Django REST Framework', 'Python 3.13', 'Gunicorn', 'PostgreSQL (Neon)'],
        language: ['Python', 'JavaScript', 'TypeScript'],
        frameworks: ['Django', 'WhiteNoise', 'django-cors-headers'],
        stateManagement: ['React Hooks'],
        other: ['JWT Auth (simplejwt)', 'Vercel', 'Render.com', 'jsPDF', 'xlsx', 'Axios', 'date-fns']
      }
    },
    {
      title: 'Homa Booking',
      category: 'Spiritual Services',
      match: 'Ritual Booking',
      description: 'Online platform for booking Hindu religious ceremonies and rituals.',
      gradient: 'linear-gradient(135deg, #FF9A56 0%, #FF6B6B 100%)',
      url: 'https://astrovastushrivmjoshi.com/booking-homa/',
      image: homaImg,
      imagePosition: 'top left',
      techStack: {
        frontend: ['React 18', 'Material-UI v5', 'React Big Calendar', 'date-fns', '@mui/icons-material'],
        backend: ['Firebase 10.1', 'Cloud Firestore', 'Firebase Authentication', 'Firebase Hosting'],
        language: ['JavaScript'],
        frameworks: ['React Router DOM', 'Emotion (styled)'],
        stateManagement: ['React Hooks', 'LocalStorage'],
        paymentGateways: ['Razorpay'],
        other: ['Recharts', 'jsPDF', 'xlsx', 'WhatsApp Integration', 'Panchanga Service', 'Role-Based Access']
      }
    },
    {
      title: 'MrCake House',
      category: 'E-Commerce',
      match: 'Bakery',
      description: 'Custom cake ordering platform with design customization and delivery tracking.',
      challenge: 'Custom cake orders require choices that a standard product checkout does not capture.',
      solution: 'A commerce experience supports cake customization, ordering and delivery tracking.',
      gradient: 'linear-gradient(135deg, #FFDEE9 0%, #B5FFFC 100%)',
      url: 'https://mrcakehouse.com/',
      image: cakeImg,
      techStack: {
        frontend: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide React', 'Leaflet'],
        backend: ['Next.js API Routes', 'NextAuth.js 5', 'Prisma 6', 'CockroachDB (PostgreSQL)', 'Node.js'],
        language: ['TypeScript'],
        frameworks: ['Next.js', 'Prisma ORM', 'Zod', 'React Leaflet'],
        stateManagement: ['Zustand', 'React Context'],
        paymentGateways: ['Razorpay', 'PayPal'],
        other: ['Recharts', 'Next-PWA', 'bcryptjs', 'Sharp', 'Vercel-ready', 'GPS Tracking', 'Role-Based Auth']
      }
    },
  ];

export const featuredProjects = [projects[0], projects[5], projects[7]];
