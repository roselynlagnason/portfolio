// Add a "demo" or "code" link to any project and its button appears automatically.
export const projects = [
  {
    number: '01', category: 'CAPSTONE · WEB APP', title: 'SportPass', image: 'sportpass.jpg', demo: 'https://sportpass-csd.vercel.app/', code: 'https://github.com/roselynlagnason/sportpass-capstone',
    subtitle: 'Student Performance Tracking and Activity Management System · Senior Developer',
    description: 'My capstone, with features for tracking student participation and managing sportfest activities. I built the front end and back end and deployed it on the school server.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express', 'MySQL']
  },
  {
    number: '02', category: 'SECURITY · REACT', title: 'Vigilix',
    description: 'A honeypot-style login monitor that records sign-in attempts, locks out repeated tries on the server, and gives an admin console with a threat map and IP blocking.',
    stack: ['React', 'Supabase', 'Leaflet', 'Vercel'], code: 'https://github.com/roselynlagnason/brute-force-monitor'
  },
  {
    number: '03', category: 'SPORTS · REACT', title: 'OPENPLAY', image: 'openplay.jpg', demo: 'https://pickleball-matchmaker-nine.vercel.app/',
    description: 'A manager for pickleball open-play sessions, made for one organizer on one device, with backup and restore.',
    stack: ['React', 'Vite', 'localStorage'], code: 'https://github.com/roselynlagnason/pickleball-matchmaker'
  },
  {
    number: '04', category: 'BOOKING · FULL STACK', title: 'GlowUp Studio', image: 'glowup.jpg',
    description: 'A make-up booking system where clients browse services and request appointments, and an admin manages bookings.',
    stack: ['React', 'NestJS', 'Prisma', 'MySQL'], code: 'https://github.com/roselynlagnason/makeup-booking-system'
  }
]
