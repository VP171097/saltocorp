// Single source of truth for all site content (carried over from saltocorp.com).

export const site = {
  name: 'SaltoCorp',
  url: 'https://saltocorp.com',
  tagline: 'Leaping Businesses Forward.',
  description:
    'SaltoCorp a CMMI Level 3 company is a team of app developers creating digital experiences for global visionaries.',
  phone: '+91 93541 55311',
  phoneHref: '+919354155311',
  email: 'mail@saltocorp.com',
  address: 'Noida Sector 125, Uttar Pradesh',
  social: [
    { name: 'Instagram', href: 'https://www.instagram.com/saltocorp/' },
    { name: 'Twitter', href: 'https://twitter.com/saltocorp' },
    { name: 'Facebook', href: 'https://www.facebook.com/saltocorporation' },
  ],
  stats: { customers: 75, projects: 72, satisfaction: 98 },
};

export const nav = {
  services: [
    { label: 'Web Development', href: '/web-design/', blurb: 'Fast, secure, scalable websites & apps' },
    { label: 'Virtual Reality', href: '/virtual-reality/', blurb: 'Immersive VR & metaverse experiences' },
    { label: 'UI/UX Design', href: '/ui-ux-design/', blurb: 'Research-driven product design' },
    { label: '2D & 3D Design', href: '/2d-3d-design/', blurb: 'Animation, modelling & visuals' },
    { label: 'Data Engineering', href: '/data-engineering/', blurb: 'Pipelines, warehouses & analytics' },
  ],
  about: [
    { label: 'About us', href: '/about-us/', blurb: 'Who we are and what we do' },
    { label: 'How we think', href: '/about-us/how-we-think/', blurb: 'Mission, vision & the way we work' },
    { label: 'Career', href: '/career-saltocorp/', blurb: 'Join the team and build with us' },
  ],
  main: [
    { label: 'Portfolio', href: '/portfolio/' },
    { label: 'About us', href: '/about-us/' },
    { label: 'Blog', href: '/blog-post-saltocorp/' },
    { label: 'Get in Touch', href: '/get-in-touch/' },
  ],
};

// Core team shown on /about-us/our-people/. Leave empty until real details are provided.
export const people: { name: string; role: string; bio: string; details?: string; experience?: string; skills?: string[]; badge?: string; photo?: string; linkedin?: string }[] = [];

export const clients = [
  { name: 'Career Thirst', img: '/img/client-careerthirst.png' },
  { name: 'Mivi', img: '/img/client-mivi.png' },
  { name: 'Patanjali', img: '/img/client-patanjali.png' },
  { name: 'Slaaang', img: '/img/client-slaaang.png' },
  { name: 'Xech', img: '/img/client-xech.png' },
];

export const pillars = [
  {
    n: '01',
    title: 'Mission',
    text: 'To provide exceptional service with innovative solutions and build long-lasting relationships with our clients, aiming to be the leading service provider in our industry.',
  },
  {
    n: '02',
    title: 'Vision',
    text: 'To be the go-to company for businesses seeking reliable service solutions, with a team of highly skilled professionals passionate about delivering exceptional service.',
  },
  {
    n: '03',
    title: 'Process',
    text: 'We assess client needs, propose customized solutions, develop and implement them with ongoing monitoring and support, maintain clear communication, and focus on continuous improvement and innovation.',
  },
  {
    n: '04',
    title: 'Requirement Gathering',
    text: 'At SaltoCorp, we believe in collaborative idea generation. We listen to your requirements and align them with the latest technology trends. Our experts analyze your requirements and provide suggestions to transform your app into a superior product that meets your business objectives.',
  },
];

export const services = [
  {
    title: 'Virtual Reality (VR) App Development',
    short: 'Virtual Reality',
    lead: 'Step into the future with immersive VR experiences.',
    text: 'Our VR developers build interactive applications that redefine customer engagement and product visualization.',
    href: '/virtual-reality/',
    icon: 'vr',
  },
  {
    title: 'Digital Marketing',
    short: 'Digital Marketing',
    lead: 'Maximize your online reach with SaltoCorp’s strategic digital marketing services.',
    text: 'We blend creativity and data analytics to boost your visibility, increase conversions, and build brand loyalty.',
    href: '/get-in-touch/',
    icon: 'chart',
  },
  {
    title: 'Concept Art & Creative Design',
    short: 'Concept Art',
    lead: 'Every great product starts with a great concept.',
    text: 'Our team delivers concept art and creative design that form the foundation for animations, games, and visual experiences.',
    href: '/2d-3d-design/',
    icon: 'pen',
  },
  {
    title: 'Website Design & Web Development',
    short: 'Web Development',
    lead: 'Your website is the digital face of your business — and we make it unforgettable.',
    text: 'Our team designs responsive, user-friendly, and SEO-optimized websites tailored to your brand’s identity.',
    href: '/web-design/',
    icon: 'code',
  },
  {
    title: '3D & 2D Design and Animation',
    short: '3D & 2D Animation',
    lead: 'Bring your brand to life with stunning visuals that tell your story.',
    text: 'At SaltoCorp, we create jaw-dropping 3D and 2D animations that enhance product visualization, advertising, and digital storytelling.',
    href: '/2d-3d-design/',
    icon: 'cube',
  },
  {
    title: 'Data Engineering',
    short: 'Data Engineering',
    lead: 'Turn raw data into a reliable foundation for decisions.',
    text: 'We design and build data pipelines, warehouses and analytics platforms that are scalable, secure and ready for BI and AI.',
    href: '/data-engineering/',
    icon: 'db',
  },
  {
    title: 'UI/UX Design & Research',
    short: 'UI/UX Design',
    lead: 'We craft digital experiences that users love.',
    text: 'Our UI/UX design team focuses on research-driven design principles to make your applications intuitive, engaging, and efficient.',
    href: '/ui-ux-design/',
    icon: 'layout',
  },
];

export const whyChoose = ['Web Development', 'UI and UX Design', 'Concept Art', 'Animation', 'Virtual Reality App', 'Digital Marketing', 'Data Engineering'];

export const marqueeWords = [
  'Website Development',
  'Digital Marketing',
  'SEO',
  '3D Modeling and VFX Production',
  'Software Support',
  'Social Media Marketing',
  'Data Engineering',
];

export const websiteSteps = [
  {
    title: 'Strategic Planning',
    text: 'Every great website begins with a solid plan. We adapt our website design process to your specific needs, ensuring the final product captures your audience’s attention from the first click.',
  },
  {
    title: 'Innovative Designing',
    text: 'Great design is more than looks. Our designers craft clean, on-brand layouts and interfaces that balance visual storytelling with usability, so every page guides visitors naturally towards action.',
  },
  {
    title: 'Robust Development',
    text: 'Beyond aesthetics, we build secure, scalable, and high-performing websites. Our development team ensures your site is technically sound, delivering a smooth experience for all users.',
  },
  {
    title: 'Seamless Deployment',
    text: 'We handle the deployment process with precision, making your new website live efficiently. Our goal is a hassle-free launch, ready to capture your audience’s attention.',
  },
];

export const careerRoles = ['Data Engineer', 'Web Application developer', 'UI UX Researcher', 'Digital Marketing', 'Business Developer'];
// Open positions. HR can manage these in a Google Sheet instead (see jobsCsvUrl in lead) - the sheet wins when set.
export type Job = { title: string; type: string; location: string; experience: string; summary: string; details: string };
export const jobs: Job[] = []; // optional: fixed job cards. Leave empty to show only the apply form; HR can post cards via the Google Sheet (see jobsCsvUrl)
export const dataEngineerTracks = ['AWS Data Engineer', 'Azure Data Engineer', 'GCP Data Engineer', 'Databricks Data Engineer'];
export const jobTypes = ['Full Time (Office)', 'Internship', 'Work from home', 'Part time'];

export const posts = [
  {
    title: 'How to Choose the Best Web Application Development Company in India',
    date: 'January 28, 2026',
    tags: ['Business News', 'Website'],
    excerpt:
      'Choosing the right web application development company in India can be the difference between a successful digital product and a costly failure. With hundreds of development firms offering similar services, businesses must…',
  },
  {
    title: 'Trusted Quality: The Rise of SaltoCorp in India’s Tech Sector',
    date: 'January 24, 2026',
    tags: ['Uncategorized'],
    excerpt:
      'Why SaltoCorp Is Emerging as a Trusted Web Application Development Company in India. India has become a global hub for web application development…',
  },
  {
    title: 'Secure & Scalable Web App Development in India: Best Practices & Techniques',
    date: 'January 24, 2026',
    tags: ['Uncategorized'],
    excerpt:
      'In today’s digital-first world, web applications must be secure, scalable, and future-ready. As cyber threats increase and user expectations grow…',
  },
  {
    title: 'From AI to Edge: Top Web App Trends in India 2026',
    date: 'January 23, 2026',
    tags: ['Uncategorized'],
    excerpt:
      'Development Trends in India That Will Dominate 2026. The web application development landscape is rapidly evolving — especially in India, a global hub…',
  },
];

// ---------------------------------------------------------------------------
// Service detail pages
// ---------------------------------------------------------------------------
export type Stat = { value: number; suffix?: string; label: string };
export type Block = { title: string; text?: string; items?: string[] };

export interface ServicePage {
  slug: string;
  seoTitle: string;
  metaTitle?: string; // overrides the <title> only
  eyebrow: string;
  title: string;
  accent: string; // word(s) in title to highlight
  lead: string;
  ctaPrimary: { label: string; href: string };
  ctaSecondary?: { label: string; href: string };
  chips?: string[];
  introTitle: string;
  intro: Block[];
  introNote?: string;
  offersTitle: string;
  offers: Block[];
  stepsTitle: string;
  steps: Block[];
  extraTitle?: string;
  extra?: Block[];
  extraList?: { title: string; items: string[] };
  statsTitle?: string;
  stats: Stat[];
  closing: { title: string; text: string };
  faq?: { q: string; a: string }[];
  articles?: string[];
  siteTypes?: { title: string; lead?: string; items: Block[] };
  toolsTitle?: string;
  toolsLead?: string;
  packagesTitle?: string;
  packagesLead?: string;
  tools?: { name: string; role: string; items: string[] }[];
}

export const servicePages: Record<string, ServicePage> = {
  web: {
    slug: 'web-design',
    seoTitle: 'Web Development',
    metaTitle: 'Website & Web App Development Services in India',
    eyebrow: 'Web Dev',
    title: 'Future-ready website design & web development for ambitious brands.',
    accent: 'Future-ready',
    lead: 'Fast, secure, scalable and SEO-optimized websites — with application-grade functionality built in.',
    ctaPrimary: { label: 'Get a Free Quote', href: '/get-a-quote/' },
    ctaSecondary: { label: 'Talk to an expert', href: '/get-in-touch/' },
    chips: ['Website Development', 'Digital Marketing', 'SEO', '3D Modeling and VFX Production', 'Software Support', 'Social Media Marketing'],
    introTitle: 'Why Choose SaltoCorp?',
    intro: [
      {
        title: 'Application Design + Web Functionality',
        text: 'We integrate application design capabilities into your website:',
        items: ['Client portals', 'Admin dashboards', 'Booking systems', 'Custom CRM features', 'Interactive forms', 'Automation modules'],
      },
      {
        title: 'SEO-Ready Architecture',
        text: 'We follow a strong SEO strategy by ensuring:',
        items: ['Clean URL structures', 'Fast loading time', 'Keyword-optimized content', 'Proper headings & metadata', 'Responsive design'],
      },
      {
        title: 'Driven by Strong Communication & Strategy',
        text: 'SaltoCorp focuses heavily on:',
        items: ['Understanding business needs', 'Clear communication', 'Collaboration', 'Problem-solving', 'Continuous improvement'],
      },
      {
        title: 'Custom Website Design tailored to Your Brand',
        text: 'We design websites that reflect your brand identity with:',
        items: ['Clean and modern layouts', 'Easy navigation', 'Engaging visuals', 'High-quality 3D/2D graphics (from our animation team)', 'User-centric interface'],
      },
      {
        title: 'Cutting-Edge Web Development',
        text: 'Our development team builds websites that are:',
        items: ['Fast', 'Secure', 'Scalable', 'SEO-optimized', 'Mobile-friendly'],
      },
    ],
    offersTitle: 'Our Website Design & Development Services',
    offers: [
      { title: 'Front-End Development', text: 'Pixel-perfect layouts built using advanced frameworks:', items: ['React', 'HTML/CSS/JS', 'Next.js', 'Bootstrap'] },
      { title: 'Back-End Development', text: 'Stable, secure, and scalable backend solutions using:', items: ['Node.js', 'Laravel / PHP', 'Firebase', 'SQL & NoSQL DBs'] },
      { title: 'Website Development', text: 'Your website will look perfect on:', items: ['Mobile', 'Tablet', 'Desktop', 'All browsers'] },
      { title: 'E-Commerce Development', text: 'We build feature-rich online stores using:', items: ['WooCommerce', 'Shopify', 'Custom-built eCommerce solution'] },
      { title: 'UI/UX Design', text: 'Interactive, modern and intuitive design backed by:', items: ['User journey analysis', 'Wireframing', 'Prototyping', 'Usability testing'] },
      { title: 'Website Maintenance', text: 'We ensure your website stays:', items: ['Updated', 'Secure', 'Fast', 'Fully functional'] },
    ],
    siteTypes: {
      title: 'Websites we build for every kind of business',
      lead: 'Whatever your industry, we design and develop a site that fits how your customers find, trust and buy from you.',
      items: [
        { title: 'E-commerce stores', text: 'Online shops with catalogue, cart, secure payments, order tracking and inventory sync.', items: ['WooCommerce', 'Shopify', 'Custom checkout'] },
        { title: 'Retail & local shops', text: 'Product showcases, store locators, offers and WhatsApp ordering for brick-and-mortar brands.', items: ['Catalogue', 'Store locator', 'Click-to-order'] },
        { title: 'Pharmacy websites', text: 'Medicine catalogues, prescription upload, reorder reminders and home-delivery flows.', items: ['Prescription upload', 'Search & reorder', 'Delivery tracking'] },
        { title: 'Hospital & clinic websites', text: 'Doctor profiles, department pages, online appointment booking and patient information.', items: ['Appointment booking', 'Doctor profiles', 'Patient portal'] },
        { title: 'School & college websites', text: 'Admissions, notices, fee and results information, galleries, events and parent or student logins.', items: ['Admissions', 'Notices & events', 'Student/parent portal'] },
        { title: 'Real estate websites', text: 'Property listings with filters, galleries, maps, virtual tours and enquiry capture.', items: ['Listings & filters', 'Virtual tours', 'Lead forms'] },
        { title: 'Restaurant & hospitality', text: 'Menus, table or room booking, online ordering and Google-friendly local pages.', items: ['Menu & ordering', 'Table / room booking', 'Local SEO'] },
        { title: 'Corporate & business sites', text: 'Clear, credible company websites that explain what you do and bring in enquiries.', items: ['Service pages', 'Case studies', 'Lead capture'] },
        { title: 'Startup & SaaS websites', text: 'Fast landing pages, pricing, sign-up flows and product demos built to convert.', items: ['Landing pages', 'Pricing & sign-up', 'Integrations'] },
        { title: 'Portfolio & personal brands', text: 'Visual-first sites for designers, doctors, consultants, photographers and creators.', items: ['Galleries', 'Booking', 'Blog'] },
        { title: 'NGO & community sites', text: 'Cause pages, donation forms, event and volunteer sign-ups with a trustworthy look.', items: ['Donations', 'Events', 'Volunteer forms'] },
        { title: 'Booking & portal websites', text: 'Custom client portals, dashboards and appointment systems that automate your workflow.', items: ['Client logins', 'Dashboards', 'Automation'] },
      ],
    },
    stepsTitle: 'Our Web Development Process',
    steps: [
      { title: 'Planning', text: 'We begin with a detailed understanding of your business goals and industry trends.' },
      { title: 'Design', text: 'Our creative team creates UI/UX designs, including optional 3D/2D animations.' },
      { title: 'Prototype', text: 'We prepare the structure, layouts, and wireframes for your website.' },
      { title: 'Development', text: 'We convert the approved design into a functional, responsive website.' },
      { title: 'Testing', text: 'We test compatibility, speed, performance, user experience and security.' },
      { title: 'Deployment', text: 'Your website is launched smoothly with ongoing monitoring and support.' },
    ],
    statsTitle: 'How SaltoCorp Drives Your Digital Success',
    extraList: {
      title: 'At SaltoCorp, we help clients achieve:',
      items: ['Higher engagement', 'Stronger brand identity', 'Better conversions', 'Up to 72% business growth'],
    },
    stats: [{ value: 72, suffix: '%', label: 'business growth' }],
    closing: {
      title: 'Modern design. Smooth functionality. Long-term usability.',
      text: 'We focus on modern design, smooth functionality, digital marketing alignment and long-term usability — so your website keeps working for your business.',
    },
  },

  vr: {
    slug: 'virtual-reality',
    seoTitle: 'Virtual Reality App Development',
    metaTitle: 'VR App Development Company in India',
    eyebrow: 'Virtual Reality',
    title: 'Virtual Reality App Development',
    accent: 'Virtual Reality',
    lead: 'At SaltoCorp, we pride ourselves on being 100% committed to innovation. As a leading Application Design and development company, we understand that VR is not just a trend — it is the future of engagement.',
    ctaPrimary: { label: 'Get a Free Quote', href: '/get-a-quote/' },
    ctaSecondary: { label: 'Learn more', href: '#why' },
    introTitle: 'Why Choose SaltoCorp for Website & Application Design?',
    intro: [
      { title: 'Comprehensive Planning', text: 'We start by understanding your business, audience, and objectives to design bespoke VR applications that truly engage.' },
      { title: 'Innovative Design', text: 'Our team leverages the latest trends in 3D and 2D design and animation to produce visually stunning, user-friendly interfaces.' },
      { title: 'Targeted Development', text: 'We ensure every stage of our application development aligns with your business goals and delivers measurable results.' },
      { title: 'Prototype to Launch', text: 'From prototype to launch, our process guarantees smooth integration and optimal performance for every VR app.' },
    ],
    offersTitle: 'Our VR App Development Services',
    offers: [
      { title: 'VR App Design & Development', text: 'We design and develop feature-rich VR applications for:', items: ['Healthcare', 'Manufacturing', 'Education', 'Real estate', 'Safety & Compliance'] },
      { title: 'VR Product Visualization', text: 'Showcase your product in 3D & VR — perfect for:', items: ['E-Commerce', 'Retail', 'Real estate tours', 'Automobile demos'] },
      { title: 'Metaverse & Virtual Spaces', text: 'We build:', items: ['Virtual offices', 'Online classrooms', 'Metaverse event spaces', 'Virtual collaboration rooms'] },
      { title: 'VR for Marketing & Branding', text: 'Boost your marketing campaigns with:', items: ['VR ads', 'Immersive brand storytelling', 'Event experiences', 'Virtual showrooms'] },
    ],
    stepsTitle: 'Our VR App Development Process',
    steps: [
      { title: 'Concept Development', text: 'We shape the idea, audience and goals of your VR experience.' },
      { title: '3D Modeling & Animation', text: 'Assets and environments are modelled and animated by our 3D team.' },
      { title: 'Testing & Optimization', text: 'Performance, comfort and usability are tested and tuned.' },
      { title: 'Design & Prototyping', text: 'Interfaces and interactions are designed and prototyped.' },
      { title: 'Development & Integration', text: 'The application is built and integrated with your systems.' },
      { title: 'Deployment & Support', text: 'We launch and keep supporting your VR app after release.' },
    ],
    extraTitle: 'How Can You Be Benefited From VR Technology?',
    extra: [
      {
        title: 'The benefits of Virtual Reality',
        text: 'Majority of the user base is always looking for innovative solutions to their day-to-day routine. Incorporation of accessible VR through sustainable ways can help any brand achieve the same.',
        items: ['Better learning experience', 'Enhances business efficiency', 'Improves user engagement', 'Boosts brand loyalty', 'Enhances mode of communication', 'Mobility'],
      },
      { title: 'Client Collaboration', text: 'Transparent communication, collaborative decision-making, and a focus on solving your business problems.' },
      { title: 'Agile Methodology', text: 'Flexible, iterative development ensures your app adapts to evolving needs and technological advancements.' },
      { title: 'Business Growth', text: 'Real results: our clients see measurable growth, outperforming industry standards.' },
      {
        title: 'Why VR Apps Are the Future',
        text: 'VR enhances your business by:',
        items: ['Increasing customer engagement', 'Providing interactive product experiences', 'Reducing training costs', 'Improving brand presence', 'Delivering next-level marketing impact'],
      },
      {
        title: 'How SaltoCorp Helps Your Business Grow',
        items: ['High-quality digital assets', 'Business-focused digital solutions', 'Accurate communication during project phases', 'Seamless integration with marketing strategies'],
      },
    ],
    extraList: { title: 'Business growth areas', items: ['Sales & conversion', 'Customer experience', 'Branding', 'Market differentiation'] },
    stats: [{ value: 72, suffix: '%', label: 'business growth' }],
    closing: {
      title: 'Creativity, technical expertise and innovation.',
      text: 'SaltoCorp brings the creativity, technical expertise, and innovation needed to make your VR vision possible. Get in touch with our experts.',
    },
  },

  uiux: {
    slug: 'ui-ux-design',
    seoTitle: 'UI/UX Design & Research',
    metaTitle: 'UI/UX Design Services & Research in India',
    eyebrow: 'UI/UX Design & Research',
    title: 'Crafting Digital Experiences That Inspire, Engage & Convert',
    accent: 'Inspire, Engage & Convert',
    lead: 'Great design is more than aesthetics — it’s about creating digital experiences that feel intuitive, purposeful, and human-centric. With years of expertise in UI/UX design, website design, application design, and digital product strategy, our team transforms ideas into visually compelling and user-friendly experiences that empower brands to grow.',
    ctaPrimary: { label: 'Get a Free Quote', href: '/get-a-quote/' },
    introTitle: 'Why UI/UX Matters for Your Business',
    intro: [
      {
        title: 'A well-designed digital product has the power to:',
        items: ['Increase user engagement', 'Deliver seamless navigation', 'Enhance customer retention', 'Improve brand perception', 'Boost conversions and sales'],
      },
    ],
    introNote:
      'Our approach combines design thinking, user research, market analysis, and modern design tools to build digital experiences that help businesses thrive online.',
    offersTitle: 'UI-UX Services',
    offers: [
      {
        title: 'UI-UX Design',
        text: 'We design clean, modern, and visually stunning interfaces tailored to your brand identity. Our UI design ensures consistency, clarity, and maximum visual impact across screens.',
        items: ['Website UI design', 'Mobile app UI design', 'Web application UI', 'Dashboard design', 'Interactive screens & micro-interactions'],
      },
      {
        title: 'Website Design',
        text: 'Whether you need a brand-new site or a complete redesign, we deliver high-performing, SEO-optimized, user-centric websites that convert visitors into loyal customers.',
        items: ['Responsive website design', 'SEO-friendly structure', 'Conversion-focused layout', 'Fast-loading pages', 'Modern, engaging visuals'],
      },
      {
        title: 'Mobile App Design',
        text: 'We design mobile experiences that are smooth, intuitive, and efficient. Whether it’s Android, iOS, or cross-platform, our application design focuses on accessibility, speed, and user delight.',
        items: ['App UI screens', 'Gesture-based interactions', 'User flow optimization', 'High-fidelity prototypes'],
      },
      {
        title: 'UX Research',
        text: 'Our design decisions are backed by data and user insights. We evaluate how real users interact with your product and find opportunities to improve.',
        items: ['Competitor analysis', 'Heuristic evaluation', 'User surveys & interviews', 'A/B usability tests', 'Experience mapping'],
      },
    ],
    stepsTitle: 'Our UI/UX Design Process',
    steps: [
      { title: 'Research & Planning', text: 'We understand your business, audience, industry, and goals to build a strong foundation. “Progress begins with understanding” — our team ensures complete clarity before starting design.' },
      { title: 'Wireframing & Conceptualizing', text: 'We conceptualize screens and map user journeys ensuring each step feels logical and intuitive. Visual planning helps us build designs that capture attention and deliver results.' },
      { title: 'UI Design & Prototyping', text: 'We bring concepts to life with modern UI elements, custom graphics, smooth transitions, and brand-aligned color palettes.' },
      { title: 'Testing & Refinement', text: 'We perform usability testing and optimize the design based on feedback, ensuring the final product is flawless and user-approved.' },
      { title: 'Final Delivery & Support', text: 'Your final UI/UX package includes all design assets, prototypes, and guidelines needed for seamless development. We continue supporting you to ensure a smooth deployment.' },
    ],
    extraTitle: 'Why Choose us for UI/UX',
    extra: [
      { title: 'Human-Centered, Research-Driven', text: 'Our decision-making is backed by insights, not assumptions.' },
      { title: 'Expertise in Web & App Design', text: 'From websites to enterprise apps — our designs meet global standards.' },
      { title: 'Pixel-Perfect Visuals', text: 'We create clean, modern layouts with strong visual storytelling.' },
      { title: 'Strong Background', text: 'Our creative expertise enhances UI aesthetics and interaction design.' },
    ],
    statsTitle: 'Proven Track Record',
    stats: [
      { value: 75, suffix: '+', label: 'clients' },
      { value: 72, suffix: '+', label: 'delivered projects' },
      { value: 98, suffix: '%', label: 'client satisfaction' },
      { value: 75, suffix: '+', label: 'successful mobile apps' },
    ],
    closing: {
      title: 'Let’s Create a Design That Users Love',
      text: 'Whether you’re building a website, mobile application, dashboard, or digital product, SaltoCorp is your trusted partner for meaningful and innovative design solutions.',
    },
  },

  design: {
    slug: '2d-3d-design',
    seoTitle: '3D & 2D Design and Animation',
    metaTitle: '3D & 2D Animation & Design Services in India',
    eyebrow: '3D & 2D Design',
    title: '2D & 3D Design & Animation Services — Visual Innovation by SaltoCorp',
    accent: 'Visual Innovation',
    lead: 'Captivating visuals are the cornerstone of a strong brand presence. Our 3D & 2D Design and Animation services elevate your business’s reputation and engage your audience like never before — from stunning marketing visuals to immersive application experiences.',
    ctaPrimary: { label: 'Get a Free Quote', href: '/get-a-quote/' },
    ctaSecondary: { label: 'Live Chat', href: '/get-in-touch/' },
    introTitle: 'Why Choose SaltoCorp?',
    introNote:
      'In today’s competitive digital landscape, static images are often not enough. Dynamic 3D & 2D animations capture attention, convey complex information simply, and leave a lasting impression. Whether you need compelling website design elements, intuitive application design animations, or engaging content for your digital marketing campaigns, our expert team utilizes cutting-edge technology to deliver exceptional results. Every project is unique, and our approach is tailored to your specific goals.',
    intro: [
      { title: 'Market Reputation', text: 'SaltoCorp established its first reputation in the industry by delivering premium 3D and 2D designs for advertising and digital media.' },
      { title: 'Innovative Technology', text: 'We use the latest tools to build exceptional models, captivating audiences and setting new standards in animation and application design.' },
      { title: 'Holistic Approach', text: 'Each project is customized to your unique goals, aligning design and animation with your branding, website, and marketing strategy.' },
      { title: 'Communication', text: 'Our process is transparent and collaborative — we inform and involve you at every step, ensuring your vision is realized.' },
    ],
    offersTitle: 'Beyond Animation: Integrated Digital Solutions',
    offers: [
      { title: 'Web Development', text: 'Creating responsive, user-friendly, and dynamic websites optimized for performance and SEO. Modern websites are built with search engine optimization in mind, helping your business rank higher on Google.' },
      { title: 'UI/UX Design & Research', text: 'Ensuring your digital products are intuitive, engaging, and easy to use. A visually appealing interface combined with a smooth user experience increases engagement, builds trust, and drives conversions.' },
      { title: 'Digital Marketing', text: 'Leveraging our visual content to promote products or services using digital channels such as search engines, social media, email, websites, and mobile applications — with performance you can track and optimize in real time.' },
      { title: 'App Development', text: 'In today’s mobile-driven world, app development is a key factor in business success. Mobile and web applications keep you competitive with millions of users relying on smartphones and digital platforms daily.' },
    ],
    stepsTitle: 'Our Creative Process',
    steps: [
      { title: 'Planning', text: 'We adapt our design and animation planning to fit your needs, supporting your overall digital marketing strategy.' },
      { title: 'Designing', text: 'Our expert designers create bespoke 3D and 2D models that complement your website, application design, and brand messaging.' },
      { title: 'Target', text: 'Targeted animation and interactive visuals engage users, drive conversions, and add value to your online platforms.' },
      { title: 'Deployment', text: 'Seamless integration of assets into your website, mobile applications, and promotional materials for maximum impact.' },
    ],
    statsTitle: 'Proven Excellence',
    stats: [
      { value: 72, suffix: '+', label: 'delivered projects' },
      { value: 75, suffix: '+', label: 'happy clients' },
      { value: 98, suffix: '%', label: 'customer satisfaction rate' },
    ],
    closing: {
      title: 'Transform Your Business with SaltoCorp',
      text: 'Maximize your online presence and business performance with SaltoCorp’s holistic approach — combining advanced 3D & 2D design, website development, application design, and digital marketing expertise. Contact us today to discuss your project and discover how our expertise can drive your business growth.',
    },
  },
  data: {
    slug: 'data-engineering',
    seoTitle: 'Data Engineering',
    metaTitle: 'Data Engineering Services: Pipelines & Analytics',
    eyebrow: 'Data Engineering',
    title: 'Data engineering that turns raw data into business decisions.',
    accent: 'business decisions',
    lead: 'At SaltoCorp, we design and build the data foundations behind great products — reliable pipelines, lakehouses and analytics platforms on Databricks, PySpark and Microsoft Azure that are scalable, secure and ready for BI and AI.',
    ctaPrimary: { label: 'Get a Free Quote', href: '/get-a-quote/' },
    ctaSecondary: { label: 'Talk to an expert', href: '/get-in-touch/' },
    chips: ['Databricks', 'PySpark', 'Microsoft Azure', 'Data Pipelines', 'ETL / ELT', 'Delta Lake', 'Lakehouse', 'Kafka', 'Unity Catalog', 'Real-Time Streaming'],
    introTitle: 'Why Choose SaltoCorp for Data Engineering?',
    intro: [
      { title: 'Business-First Planning', text: 'We start with your goals, not your tools — understanding the decisions your data must support before we design a single pipeline.' },
      { title: 'Scalable by Design', text: 'Architectures that grow with your data volume, users and use cases, without costly rewrites.' },
      { title: 'Secure & Compliant', text: 'Access control, encryption and governance practices built in from day one to protect sensitive information.' },
      { title: 'Connected to Your Product', text: 'Our web, app, UI/UX and design teams work alongside our data engineers, so insights reach users through dashboards and apps they love.' },
    ],
    offersTitle: 'Our Data Engineering Services',
    offers: [
      { title: 'Data Pipelines & Integration', text: 'Reliable ingestion and transformation from every source:', items: ['ETL / ELT with PySpark', 'Databricks Jobs & Azure Function Apps orchestration', 'API & database integration', 'Batch & incremental loads'] },
      { title: 'Lakehouse & Warehousing', text: 'Central, trusted storage built for analytics:', items: ['Databricks lakehouse & Delta Lake', 'Medallion (bronze/silver/gold) design', 'Azure Data Lake Storage Gen2', 'Data modelling in Python & SQL'] },
      { title: 'Real-Time & Streaming', text: 'Act on data as it happens:', items: ['Spark Structured Streaming', 'Kafka streaming', 'Live dashboards', 'Alerts & monitoring'] },
      { title: 'Reporting & Dashboards', text: 'Insights your team can actually use:', items: ['Curated Gold-layer datasets for reporting', 'KPI & reporting automation', 'Self-service analytics', 'Custom admin dashboards'] },
      { title: 'Data Quality & Governance', text: 'Data you can trust:', items: ['Validation & testing', 'Lineage & documentation', 'Access control', 'Privacy & compliance practices'] },
      { title: 'Cloud Migration & Modernization', text: 'Move from legacy to modern platforms:', items: ['On-premises to Azure migration', 'Legacy ETL to PySpark / Databricks', 'Cost & performance tuning', 'Ongoing support & maintenance'] },
    ],
    stepsTitle: 'Our Data Engineering Process',
    steps: [
      { title: 'Discovery', text: 'We map your business questions, data sources, volumes and constraints.' },
      { title: 'Architecture', text: 'We design the target platform, models and security approach, and agree on tooling.' },
      { title: 'Build Pipelines', text: 'We develop and automate ingestion, transformation and loading with version control.' },
      { title: 'Validate & Test', text: 'We test data quality, performance and reliability before anything goes live.' },
      { title: 'Visualize', text: 'We deliver dashboards and APIs that put insights in front of the right people.' },
      { title: 'Deploy & Support', text: 'We launch with monitoring and keep improving as your data and needs grow.' },
    ],
    extraTitle: 'Where Data Engineering Delivers',
    extra: [
      { title: 'Better decisions', text: 'A single, trusted view of your business replaces scattered spreadsheets and conflicting reports.' },
      { title: 'Faster operations', text: 'Automation removes manual data handling, so teams spend time on analysis instead of cleanup.' },
      { title: 'AI-ready foundations', text: 'Clean, well-modelled data is the prerequisite for analytics, machine learning and AI-driven features.' },
      { title: 'Better products', text: 'Combine your data platform with our web, mobile, VR and UI/UX expertise to ship data-driven experiences.', items: ['Client portals & admin dashboards', 'Personalisation & recommendations', 'Usage analytics for product teams'] },
    ],
    articles: ['data-engineering-explained-guide-for-business-leaders', 'databricks-lakehouse-what-it-is-and-when-you-need-one', 'pyspark-for-data-engineering-when-to-use-it', 'modern-data-platform-on-azure-reference-architecture'],
    toolsTitle: 'Tools & technologies we build with',
    packagesTitle: 'Packages by data size',
    packagesLead: 'Scope depends on how much data you have and how fast it moves. These starting points show what is typically included; the final scope is agreed after a short discovery call.',
    toolsLead: 'A modern, cloud-native data stack — chosen for your scale, budget and team, never for fashion.',
    tools: [
      { name: 'Databricks', role: 'Unified lakehouse platform for data engineering, analytics and ML', items: ['Delta Lake', 'Notebooks & Jobs', 'Unity Catalog governance', 'Medallion architecture'] },
      { name: 'PySpark', role: 'Distributed processing for large-scale transformation', items: ['Batch ETL / ELT', 'Spark SQL & DataFrames', 'Structured Streaming', 'Performance tuning'] },
      { name: 'Microsoft Azure', role: 'Secure, scalable cloud foundation for your data platform', items: ['Azure Data Lake Storage Gen2', 'Azure SQL Server & Cosmos DB', 'Azure Function Apps', 'Key Vault'] },
      { name: 'Analytics & Reporting', role: 'Putting trusted data in front of decision-makers', items: ['SQL & Python', 'Kafka & Structured Streaming', 'Custom dashboards', 'APIs for apps'] },
    ],
    statsTitle: 'Backed by a Proven Track Record',
    stats: [
      { value: 75, suffix: '+', label: 'happy clients' },
      { value: 72, suffix: '+', label: 'delivered projects' },
      { value: 98, suffix: '%', label: 'client satisfaction' },
    ],
    closing: {
      title: 'Let’s build your data foundation.',
      text: 'Whether you’re starting from spreadsheets or modernizing a legacy platform, SaltoCorp’s team will help you collect, organize and use your data with confidence. Get in touch with our experts.',
    },
  },
};

// ---------------------------------------------------------------------------
// Lead-generation configuration. Everything optional is driven by env vars
// (PUBLIC_*) so no code change is needed once you have the accounts/keys.
// ---------------------------------------------------------------------------
const env = import.meta.env;
export const lead = {
  formEndpoint: (env.PUBLIC_FORM_ENDPOINT as string) || (env.PUBLIC_FORM_ACCESS_KEY ? 'https://api.web3forms.com/submit' : ''),      // e.g. https://api.web3forms.com/submit or a Formspree URL
  formAccessKey: (env.PUBLIC_FORM_ACCESS_KEY as string) || '',   // Web3Forms access key (public by design)
  jobsCsvUrl: (env.PUBLIC_JOBS_CSV_URL as string) || '',          // Published Google Sheet (CSV) with open positions
  bookingUrl: (env.PUBLIC_BOOKING_URL as string) || '',          // Calendly / Google Calendar booking page
  whatsapp: (env.PUBLIC_WHATSAPP as string) || '919354155311',   // international format, no + or spaces
  gaId: (env.PUBLIC_GA_ID as string) || '',                      // e.g. G-XXXXXXXXXX
  gtmId: (env.PUBLIC_GTM_ID as string) || 'GTM-PGDN43FS',        // Google Tag Manager container id
  plausibleDomain: (env.PUBLIC_PLAUSIBLE_DOMAIN as string) || '',
  gscVerification: (env.PUBLIC_GSC_VERIFICATION as string) || '',
  linkedin: (env.PUBLIC_LINKEDIN as string) || 'https://www.linkedin.com/company/saltocorp/home/',
};

export const trust = [
  { big: 'CMMI', small: 'Level 3 company' },
  { big: '75+', small: 'happy customers' },
  { big: '72+', small: 'projects delivered' },
  { big: '24h', small: 'response on every enquiry' },
];

export const projectTypes = [
  'Website / Web app',
  'E-commerce store',
  'Mobile app',
  'UI/UX design',
  'VR / 3D / Animation',
  'Data engineering',
  'Digital marketing',
  'Not sure yet',
];
export const budgets = ['Under ₹50k', '₹50k – ₹2L', '₹2L – ₹5L', '₹5L – ₹15L', '₹15L+', 'Not decided'];
export const timelines = ['ASAP', '1 – 3 months', '3 – 6 months', 'Just exploring'];

// Packages describe scope only. Add `price: 'From ₹XX,000'` to show a price on a card.
export type Package = { name: string; for: string; items: string[]; price?: string; popular?: boolean; meta?: string };
export const packages: Package[] = [
  {
    name: 'Business Website',
    for: 'Brands that need a fast, SEO-ready website',
    items: ['Custom responsive design', 'SEO-ready structure & metadata', 'Contact forms & analytics', 'Deployment & basic support'],
  },
  {
    name: 'Web App / E-commerce',
    for: 'Portals, dashboards, booking systems and online stores',
    items: ['React / Next.js & Node.js / Laravel', 'Client portals & admin dashboards', 'WooCommerce, Shopify or custom checkout', 'Testing, security & maintenance'],
    popular: true,
  },
  {
    name: 'Mobile App',
    for: 'Android, iOS or cross-platform products',
    items: ['UX research & high-fidelity prototypes', 'Android / iOS / cross-platform build', 'API & backend integration', 'Launch support'],
  },
  {
    name: 'VR / 3D / Animation',
    for: 'Immersive, visual-first experiences',
    items: ['Concept art & 3D modelling', 'VR apps & product visualization', '2D / 3D animation for marketing', 'Integration into web & apps'],
  },
  {
    name: 'Data Engineering',
    for: 'Teams that need reliable pipelines, a lakehouse and analytics',
    items: ['Databricks lakehouse & Delta Lake', 'PySpark ETL / ELT pipelines', 'Python & SQL transformation and modelling', 'Azure data platform & reporting-ready Gold layers'],
  },
];

// Data Engineering packages are scoped by data size. Ranges are guidance — the final scope is agreed after discovery.
export const dataPackages: Package[] = [
  {
    name: 'Data Starter',
    meta: 'Up to ~100 GB · batch',
    for: 'Small to mid-size data that needs to be clean, joined and reportable',
    items: ['Python & SQL pipelines', 'Azure SQL Server & Azure Function Apps', 'Data cleaning, modelling & validation', 'Reporting-ready datasets with scheduled refresh'],
  },
  {
    name: 'Data Growth',
    meta: '100 GB – 10 TB · lakehouse',
    for: 'Growing data volumes that outgrow spreadsheets and single databases',
    items: ['Databricks lakehouse & Delta Lake', 'PySpark ETL / ELT with medallion layers', 'Incremental loads, orchestration & data-quality checks', 'BI and API integration for teams and apps'],
    popular: true,
  },
  {
    name: 'Data Scale',
    meta: '10 TB+ · streaming & governance',
    for: 'Large, fast or regulated data that needs performance, control and uptime',
    items: ['PySpark & Structured Streaming (near real-time)', 'Unity Catalog governance & access control', 'Performance & cost tuning on Databricks / Azure', 'CI/CD, monitoring, alerting & ongoing support'],
  },
];

// Add real client quotes here (name, role, company, quote). The section appears automatically.
export const testimonials: { name: string; role: string; company: string; quote: string }[] = [];
// Add real case studies here. The case-study grid on /portfolio/ appears automatically.
export const caseStudies: { title: string; client: string; img?: string; problem: string; solution: string; result: string; tags: string[] }[] = [];

export const faqs = {
  general: [
    { q: 'How do I get a quote?', a: 'Fill in the short quote form or message us on WhatsApp. We reply within 24 hours and, after a short discovery call, send a scoped estimate.' },
    { q: 'What does a project cost?', a: 'It depends on scope, features and timeline. We give a clear estimate after understanding your requirements — there is no obligation, and the first consultation is free.' },
    { q: 'Which technologies do you use?', a: 'React, Next.js, HTML/CSS/JS and Bootstrap on the front end; Node.js, Laravel/PHP, Firebase and SQL/NoSQL databases on the back end; WooCommerce and Shopify for stores; and Databricks, PySpark and Microsoft Azure for data engineering.' },
    { q: 'Do you provide support after launch?', a: 'Yes. We offer website maintenance and software support so your product stays updated, secure and fast.' },
    { q: 'Where are you based?', a: 'SaltoCorp is based in Noida, Uttar Pradesh, India, and works with clients across industries and regions.' },
  ],
  web: [
    { q: 'Will my website be SEO-friendly?', a: 'Yes. We build with clean URL structures, fast loading, proper headings and metadata, keyword-optimized content and responsive design.' },
    { q: 'Can you add features like client portals or booking?', a: 'Yes. We integrate client portals, admin dashboards, booking systems, custom CRM features, interactive forms and automation modules.' },
    { q: 'Do you build e-commerce stores?', a: 'Yes — on WooCommerce, Shopify, or a custom-built e-commerce solution depending on your needs.' },
    { q: 'Do you maintain the site after launch?', a: 'Yes. Website maintenance keeps your site updated, secure, fast and fully functional.' },
  ],
  vr: [
    { q: 'Which industries benefit from VR apps?', a: 'We build VR applications for healthcare, manufacturing, education, real estate, safety & compliance, retail and automobile demos, among others.' },
    { q: 'Can VR be used for marketing?', a: 'Yes — VR ads, immersive brand storytelling, event experiences and virtual showrooms.' },
    { q: 'How do you build a VR app?', a: 'Concept development, 3D modelling & animation, design & prototyping, development & integration, testing & optimization, then deployment & support.' },
  ],
  uiux: [
    { q: 'Do you do research before designing?', a: 'Yes. We use competitor analysis, heuristic evaluation, user surveys & interviews, A/B usability tests and experience mapping.' },
    { q: 'What do I receive at the end?', a: 'All design assets, prototypes and guidelines needed for seamless development, plus support through deployment.' },
    { q: 'Do you design mobile apps?', a: 'Yes — Android, iOS or cross-platform, with user flows and high-fidelity prototypes.' },
  ],
  design: [
    { q: 'What 3D & 2D work do you do?', a: '3D and 2D models and animations for advertising, product visualization, digital storytelling, games, film and web/app experiences.' },
    { q: 'Can the assets go straight into my website or app?', a: 'Yes. Deployment includes integrating assets into your website, mobile applications and promotional materials.' },
  ],
  data: [
    { q: 'Which data tools and platforms do you work with?', a: 'We build on Databricks (Delta Lake, notebooks, jobs), PySpark and Microsoft Azure — including Azure Data Lake Storage Gen2, Azure SQL Server, Cosmos DB, Function Apps and Key Vault, plus Kafka and Spark Structured Streaming — with SQL and Python for transformation and analytics.' },
    { q: 'Do you migrate existing ETL and databases?', a: 'Yes. We migrate legacy ETL jobs and on-premises databases to Azure and Databricks, validating data at every step so reports stay consistent.' },
    { q: 'We only have spreadsheets today. Can you help?', a: 'Yes. We start from your business questions, then build the pipelines, storage and dashboards to replace manual reporting.' },
    { q: 'Do you work with real-time data?', a: 'Yes — event streaming, live dashboards and alerts alongside traditional batch pipelines.' },
    { q: 'How do you keep data secure?', a: 'Access control, encryption and governance practices are designed in from the start, along with validation and testing for data quality.' },
  ],
};

servicePages.web.faq = faqs.web;
servicePages.vr.faq = faqs.vr;
servicePages.uiux.faq = faqs.uiux;
servicePages.design.faq = faqs.design;
servicePages.data.faq = faqs.data;

export const locationPages = {
  noida: {
    slug: 'web-development-company-noida',
    seoTitle: 'Web Development Company in Noida',
    eyebrow: 'Noida · Uttar Pradesh',
    title: 'Web development company in Noida for ambitious brands.',
    accent: 'in Noida',
    lead: 'SaltoCorp is a CMMI Level 3 team based in Noida that designs and builds fast, secure, SEO-ready websites, web applications and e-commerce stores for businesses across India and abroad.',
  },
  india: {
    slug: 'web-app-development-company-india',
    seoTitle: 'Web & App Development Company in India',
    eyebrow: 'India · Global delivery',
    title: 'Web & app development from India, built to global standards.',
    accent: 'global standards',
    lead: 'From custom web applications and mobile apps to UI/UX, VR and 3D — SaltoCorp combines CMMI Level 3 processes, transparent communication and long-term support to deliver products that grow your business.',
  },
};
