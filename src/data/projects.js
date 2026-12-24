import vishwa from '../assets/vishwa-cover.png';
import quick from '../assets/quick.png';
import prerane from '../assets/prerane2.jpeg';
import sagar from '../assets/sagar2.jpeg';
import cake from '../assets/mrcake4.png';
import homa from '../assets/homa-cover.png';
import horoscope from '../assets/horoscope.jpeg';
import shakti from '../assets/shakti.jpeg';
import restrosync from '../assets/restrosync.jpeg';
import billing from '../assets/billing.jpeg';
import vastupro from '../assets/vastupro.jpeg';
import utsaaha from '../assets/utsaaha.jpeg';
import lms from '../assets/lms.jpeg';
import joshi from '../assets/joshi-site.jpeg';
import masterclass from '../assets/masterclass.jpeg';
import stylix from '../assets/ssms.jpeg';

// To add a small project, append an object to the last group.
export const groups = [
  {
    title: 'Products we own',
    text: 'Designed, built and run by us. Each one has a live demo you can open now.',
    projects: [
      { id: 'restrosync', name: 'RestroSync', kind: 'Restaurant management', url: 'https://restrosync.prashanvitech.com/', action: 'Open the demo', image: restrosync,
        text: 'Point of sale and restaurant management for one counter or a chain of outlets. Orders move from the table to the kitchen display to the bill without being written twice.',
        does: ['Kitchen display and KOT management', 'Dine-in, takeaway and delivery', 'GST billing with split, merge and refunds', 'Captain app for ordering at the table', 'Inventory, loyalty and branch analytics'],
        stack: ['NestJS', 'React', 'PostgreSQL', 'Redis', 'Flutter'] },
      { id: 'shopbill', name: 'ShopBill', kind: 'Retail billing', url: 'https://billing.prashanvitech.com/', action: 'Open the demo', image: billing,
        text: 'Desktop billing for kirana and retail shops. It works with no internet connection and syncs to the cloud when the line comes back.',
        does: ['Offline billing with cloud sync', 'GST reports and GSTR-1 export', 'Thermal printing, barcode scanning and UPI QR', 'Customer khata, suppliers and stock', 'Six languages, including Hindi and Kannada'],
        stack: ['Electron', 'React', 'SQLite', 'Django'] },
      { id: 'stylix', name: 'Stylix', kind: 'Salon and spa management', url: 'https://stylix.prashanvitech.com/', action: 'Open the demo', image: stylix,
        text: 'Runs the queue, the chairs and the till for salons and spas, with a mobile app for their customers.',
        does: ['Live queue management', 'Customer profiles and loyalty points', 'GST billing with thermal printing', 'Customer mobile app', 'Separate access for admin, staff and billing'],
        stack: ['Next.js', 'Express', 'tRPC', 'PostgreSQL', 'React Native'] },
    ],
  },
  {
    title: 'Systems for clients',
    text: 'Built around how one organisation works, from a foundry floor to a district office.',
    projects: [
      { id: 'vastupro', name: 'VastuPRO', kind: 'Vastu analysis platform', url: 'https://vastupro.joshiinstitute.com/', action: 'Visit VastuPRO', image: vastupro, status: 'Live on web, mobile apps on the way',
        text: 'Joshi Institute’s professional suite for Vastu consultants. Upload a floor plan, mark the boundary and set north. Our own geometry engine measures every direction and produces the report.',
        does: ['16-direction area analysis', '32-entrance coverage', 'Consultant-branded PDF reports', 'Vastu compass for site visits', 'Aaya calculator, muhurtas and Vastu library', 'English and Kannada'],
        stack: ['TypeScript', 'React', 'Konva', 'Fastify', 'PostgreSQL', 'Capacitor'] },
      { id: 'vishwa', name: 'Vishwa Engineers ERP', kind: 'Foundry ERP', url: 'https://vishwaengineers.com', action: 'Visit Vishwa Engineers', image: vishwa,
        text: 'A precision foundry coordinates orders, materials, production, inspection and dispatch in one system. Nine roles, from owner to dispatch manager, each see the part that is theirs.',
        does: ['Customer work orders', 'Raw material inventory', 'Production batches and heat numbers', 'Quality inspection', 'Delivery challans'],
        stack: ['React', 'TypeScript', 'Node.js', 'Express', 'PostgreSQL'] },
      { id: 'quickvenue', name: 'QuickVenue', kind: 'Venue booking', url: 'https://www.quickvenue.in/', action: 'Visit QuickVenue', image: quick,
        text: 'Finds and books halls in Belagavi for weddings, receptions and parties, with the owner’s side of the booking managed in the same place.',
        does: ['Search by hall, city or feature', 'Maps and venue details', 'Booking management', 'Reports and exports'],
        stack: ['React', 'Django REST Framework', 'PostgreSQL', 'Google Maps'] },
      { id: 'utsaaha', name: 'Utsaaha', kind: 'Home-cooked meal subscriptions', image: utsaaha, status: 'Launching soon',
        text: 'Connects home cooks, delivery partners and people who want a home-cooked vegetarian meal every day. Three mobile apps and an admin dashboard run on one platform.',
        does: ['Customer, cook and delivery apps', 'Meal plans with pause and skip', 'Daily orders and delivery batches', 'Live order tracking', 'Cook and rider earnings'],
        stack: ['React Native', 'Expo', 'Node.js', 'PostgreSQL', 'PostGIS', 'Redis'] },
      { id: 'dudc', name: 'DUDC Belagavi', kind: 'Pendency monitoring', status: 'Internal system',
        text: 'Shows a district office what is pending, where, and with whom across the 38 urban local bodies of Belagavi district. Each body sees its own work and answers queries in the same place.',
        does: ['District-wide view with drill-down', 'Separate access for every local body', 'Query and response tracking', 'Trends and consolidated export'],
        stack: ['Django', 'React', 'PostgreSQL', 'Redis'] },
      { id: 'ccare', name: 'CCARE Blossom', kind: 'Serviced apartments', status: 'In development',
        text: 'A website, direct booking and management portals for a serviced apartment property in Belagavi, with a separate portal for the apartment owners.',
        does: ['Public website and direct booking', 'Admin portal', 'Owner portal with statements'],
        stack: ['Next.js', 'NestJS', 'Prisma', 'PostgreSQL'] },
      { id: 'prerane', name: 'Prerane', kind: 'Education management', url: 'https://prerane.in/', action: 'Visit Prerane', image: prerane,
        text: 'An education portal with separate access for the district office, the block office and the school principal.',
        does: ['District, block and school access levels', 'Role-based dashboards', 'Excel export for reporting'],
        stack: ['Django', 'Python', 'PostgreSQL', 'Google Cloud'] },
      { id: 'mrcake', name: 'MrCake House', kind: 'Custom cake ordering', url: 'https://mrcakehouse.com/', action: 'Visit MrCake House', image: cake,
        text: 'A bakery storefront for orders that a standard checkout cannot describe: size, flavour, design, message and delivery.',
        does: ['Cake customisation', 'Delivery tracking', 'Online payment', 'Separate staff and customer access'],
        stack: ['Next.js', 'TypeScript', 'Prisma', 'CockroachDB', 'Razorpay'] },
      { id: 'sagar', name: 'Trade with Sagar', kind: 'Trading education', url: 'https://tradewithsagar.com/', action: 'Visit Trade with Sagar', image: sagar,
        text: 'Publishes educational swing-trading calls and tracks what happened to each of them.',
        does: ['Market data integration', 'Trade tracking', 'Member accounts', 'Email updates'],
        stack: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL'] },
    ],
  },
  {
    title: 'Smaller builds',
    compact: true,
    text: 'Focused sites and tools that do one job.',
    projects: [
      { id: 'lms', name: 'VM Joshi Academy', kind: 'Online learning', url: 'https://learning.astrovastushrivmjoshi.com/', image: lms, text: 'A learning platform for astrology and Vastu courses, with video lessons and online payment.', stack: ['Frappe LMS', 'MariaDB', 'AWS'] },
      { id: 'joshi-institute', name: 'Joshi Institute', kind: 'Institute website', url: 'https://joshiinstitute.com/', image: joshi, text: 'The institute’s main site for courses, workshops and articles, in English and Kannada.', stack: ['Next.js', 'React'] },
      { id: 'masterclass', name: 'Vastu Masterclass', kind: 'Campaign page', url: 'https://vastushastra.joshiinstitute.com/', image: masterclass, text: 'A Kannada landing page for a three-day course, with a seat map and enquiry form.', stack: ['Next.js', 'Tailwind CSS'] },
      { id: 'lead-automation', name: 'Lead Automation', kind: 'WhatsApp follow-up', status: 'Internal tool', text: 'Reads new enquiries from campaign sheets and sends each one the right WhatsApp message, once.', stack: ['Google Apps Script', 'MSG91'] },
      { id: 'homa', name: 'Homa Booking', kind: 'Ritual booking', url: 'https://astrovastushrivmjoshi.com/booking-homa/', image: homa, text: 'Manages homa and pooja bookings, walk-in clients, class enquiries and WhatsApp messages.', stack: ['React', 'Firebase', 'Razorpay'] },
      { id: 'horoscopebook', name: 'Horoscopebook', kind: 'Personalised reports', url: 'https://astrovastushrivmjoshi.com/horoscopebook/', image: horoscope, text: 'Takes orders for printed, personalised horoscope books, from birth details through payment and shipping.', stack: ['Node.js', 'Express', 'Razorpay', 'Shiprocket'] },
      { id: 'shaktikit', name: 'Shakti Kit', kind: 'Product storefront', url: 'https://astrovastushrivmjoshi.com/shaktikit/', image: shakti, text: 'A single-product store that explains the kit and takes the order.', stack: ['React', 'TypeScript', 'Razorpay', 'Shiprocket'] },
    ],
  },
];
