const base = import.meta.env.BASE_URL;

export const siteData = {
  brand: {
    name: 'BizConsult',
    tagline: 'BUSINESS CONSULTANCY',
    phone: '+91 98765 43210',
    email: 'hello@bizconsult.in',
    location: 'Chennai, India',
  },
  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Projects', href: '#projects' },
    { label: 'Insights', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ],
  stats: [
    { number: 500, suffix: '+', label: 'Happy Clients', icon: 'Users' },
    { number: 98, suffix: '%', label: 'Client Satisfaction', icon: 'BarChart3' },
    { number: 15, suffix: '+', label: 'Industry Expertise', icon: 'Handshake' },
    { number: 10, suffix: '+', label: 'Years of Excellence', icon: 'Trophy' },
  ],
  aboutBenefits: [
    { title: 'Clear Strategies for Real Growth', icon: 'Target' },
    { title: 'Operational Excellence', icon: 'Leaf' },
    { title: 'Long-term Business Value', icon: 'Layers' },
  ],
  services: [
    { id: 'strategy', title: 'Business Strategy', icon: 'Compass' },
    { id: 'process', title: 'Process Optimization', icon: 'Settings' },
    { id: 'management', title: 'Management Consulting', icon: 'Users' },
    { id: 'market', title: 'Market Expansion', icon: 'Megaphone' },
    { id: 'digital', title: 'Digital Transformation', icon: 'Lightbulb' },
  ],
  projects: [
    { title: 'Manufacturing Process Improvement', image: `${base}images/project-1.png` },
    { title: 'Business Expansion Strategy', image: `${base}images/project-2.png` },
    { title: 'Supply Chain Optimization', image: `${base}images/project-3.png` },
  ],
  testimonials: [
    {
      quote:
        'BizConsult helped us streamline our operations, reduce costs and achieve a 40% growth within a year. Highly professional and result-oriented.',
      author: 'Karthik R',
      role: 'Managing Director, GreenTech Industries',
      avatar: `${base}images/client-karthik.png`,
      bgImage: `${base}images/testimonial-growth-bg.png`,
      rating: 5,
    },
    {
      quote:
        'Their market expansion roadmap cut our launch risk in half and helped us scale into three new cities within six months.',
      author: 'Priya Menon',
      role: 'COO, Apex Retail Group',
      avatar: `${base}images/client-karthik.png`,
      bgImage: `${base}images/testimonial-growth-bg.png`,
      rating: 5,
    },
  ],
};