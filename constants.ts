import { Course, FullInstitutionData, Program, SubscriptionTier } from './types';

const institutionalCourses: Course[] = [];
const institutionalPrograms: Program[] = [];

export const fullInstitutionData: FullInstitutionData = {
  name: 'State University',
  profile: {
    tagline: 'Excellence in Digital Education.',
    about: 'Founded in 1950, State University has been a pioneer in accessible and innovative education. Our digital campus offers world-class programs designed to equip students with the skills needed for the future of work. We are accredited by the National Council for Higher Education.',
    bannerUrl: 'https://picsum.photos/seed/stateu-banner/1600/400',
    website: 'https://stateu.edu',
    social: {
      linkedin: 'https://linkedin.com/school/state-university',
      twitter: 'https://twitter.com/stateu',
    },
    contact: {
      email: 'admissions@stateu.edu',
      phone: '+1 (555) 123-4567',
    },
    supportLinks: {
      faq: 'https://stateu.edu/faq',
      helpDesk: 'https://stateu.edu/help',
      applicationPortal: 'https://stateu.edu/apply',
      inquiriesEmail: 'admissions@stateu.edu',
    },
    faculty: [
      { id: 'f1', name: 'Dr. Evelyn Reed', title: 'Head of Computer Science', avatarUrl: 'https://i.pravatar.cc/150?u=evelynreed', bio: 'Expert in AI and Machine Learning with over 20 years of research experience.' },
      { id: 'f2', name: 'Prof. Samuel Jones', title: 'Lead, Business Analytics', avatarUrl: 'https://i.pravatar.cc/150?u=samueljones', bio: 'Brings a decade of industry experience from Fortune 500 companies to the classroom.' },
    ],
    locations: [
      { id: 'loc1', name: 'Main Campus', address: '123 University Ave, Capital City, USA', imageUrl: 'https://picsum.photos/seed/campus1/400/250' },
      { id: 'loc2', name: 'Digital Innovation Hub', address: '456 Tech Park, Silicon Valley, USA', imageUrl: 'https://picsum.photos/seed/campus2/400/250' },
    ],
    partnerships: [
      { name: 'Innovate Inc.', logoUrl: 'https://picsum.photos/seed/innovate/200/100' },
      { name: 'DataDriven Co.', logoUrl: 'https://picsum.photos/seed/datadriven/200/100' },
    ],
    videoIntroductionUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    gallery: [
      { id: 'gal1', imageUrl: 'https://picsum.photos/seed/gallery1/600/400', caption: 'State-of-the-art library facilities.' },
      { id: 'gal2', imageUrl: 'https://picsum.photos/seed/gallery2/600/400', caption: 'Collaborative student spaces.' },
      { id: 'gal3', imageUrl: 'https://picsum.photos/seed/gallery3/600/400', caption: 'Vibrant campus life.' },
      { id: 'gal4', imageUrl: 'https://picsum.photos/seed/gallery4/600/400', caption: 'Modern engineering labs.' },
    ],
    impactStories: [
      {
        id: 'story1',
        title: 'From Classroom to Career',
        author: 'John Doe, Alumnus 2022',
        content: 'The skills I developed at State University directly translated to my success at Innovate Inc. The hands-on projects were invaluable.',
        imageUrl: 'https://picsum.photos/seed/story1/400/250',
      },
      {
        id: 'story2',
        title: 'Groundbreaking Research in AI',
        author: 'Dr. Evelyn Reed',
        content: 'Our latest research, published in the Journal of AI, pushes the boundaries of machine learning and was developed right here in our labs.',
        imageUrl: 'https://picsum.photos/seed/story2/400/250',
      },
    ],
    testimonials: [
      {
        id: 'it1',
        name: 'Sarah L.',
        avatarUrl: 'https://i.pravatar.cc/150?u=sarahl',
        quote: 'The flexible online programs allowed me to complete a world-class degree while working full-time. The faculty is incredibly supportive!',
        rating: 5,
      },
      {
        id: 'it2',
        name: 'David C.',
        avatarUrl: 'https://i.pravatar.cc/150?u=davidc',
        quote: 'State University career services are top-notch. I landed my dream role at DataDriven Co. thanks to the credentials issued here.',
        rating: 5,
      },
    ],
    mentorshipProgram: {
      description: 'Our award-winning mentorship program connects cohorts with industry experts and esteemed faculty to provide guidance, support, and career advice.',
      officeHours: [
        { id: 'oh1', day: 'Monday', time: '2:00 PM - 4:00 PM', facultyName: 'Dr. Evelyn Reed' },
        { id: 'oh2', day: 'Wednesday', time: '10:00 AM - 12:00 PM', facultyName: 'Prof. Samuel Jones' },
        { id: 'oh3', day: 'Friday', time: '1:00 PM - 2:00 PM', facultyName: 'General Advising' },
      ],
    },
  },
  branding: {
    logoUrl: 'https://picsum.photos/seed/stateu-logo/200/60',
    primaryColor: '#A855F7',
  },
  settings: {
    customDomain: 'campus.stateu.edu',
    whiteLabel: true,
    multiLanguage: false,
    profileVisibility: 'public',
  },
  analytics: {
    totalLearners: 5280,
    activeCourses: 0,
    certificatesIssued: 0,
    learnersPlacedInJobs: 452,
    totalRevenue: 0,
    revenueByCourse: [],
    progressDistribution: [
      { status: 'Completed', count: 1250 },
      { status: 'In Progress', count: 2530 },
      { status: 'Not Started', count: 1500 },
    ],
    demographicsByDepartment: [
      { department: 'Engineering', count: 2100 },
      { department: 'Business', count: 1500 },
      { department: 'Arts & Sciences', count: 1000 },
      { department: 'Other', count: 680 },
    ],
    demographicsByRegion: [
      { region: 'N. America', count: 2800 },
      { region: 'Europe', count: 1200 },
      { region: 'Asia', count: 800 },
      { region: 'S. America', count: 300 },
      { region: 'Other', count: 180 },
    ],
    demographicsByAge: [
      { ageGroup: '18-24', count: 1500 },
      { ageGroup: '25-34', count: 2500 },
      { ageGroup: '35-44', count: 900 },
      { ageGroup: '45+', count: 380 },
    ],
    employerConnections: [
      { employer: 'Innovate Inc.', learnersHired: 58 },
      { employer: 'DataDriven Co.', learnersHired: 42 },
      { employer: 'TechCorp', learnersHired: 35 },
      { employer: 'Creative Solutions', learnersHired: 28 },
      { employer: 'Global Net', learnersHired: 21 },
    ],
  },
  admins: [
    { id: 'admin1', name: 'Alice Johnson', email: 'alice.j@stateu.edu', role: 'Owner', lastLogin: '2 hours ago' },
    { id: 'admin2', name: 'Bob Williams', email: 'bob.w@stateu.edu', role: 'Admin', lastLogin: '1 day ago' },
  ],
  learners: [
    { id: 'learner1', name: 'John Doe', email: 'john.d@stateu.edu', progress: 85, lastActive: '2 hours ago', department: 'Engineering' },
    { id: 'learner2', name: 'Jane Smith', email: 'jane.s@stateu.edu', progress: 40, lastActive: '1 day ago', department: 'Business' },
    { id: 'learner3', name: 'Peter Jones', email: 'peter.j@stateu.edu', progress: 100, lastActive: '3 days ago', department: 'Engineering' },
    { id: 'learner4', name: 'Mary Johnson', email: 'mary.j@stateu.edu', progress: 15, lastActive: '5 days ago', department: 'Arts & Sciences' },
  ],
  monetization: {
    pricingTiers: [
      { id: 'tier1', name: 'Corporate Bulk License', price: 5000, description: 'Per 100 enrolled students / year' },
      { id: 'tier2', name: 'Departmental Access', price: 1200, description: 'Per 20 enrolled students / year' },
    ],
    scholarshipsEnabled: true,
    discounts: [
      { code: 'STATEU_FALL24', discount: 15, type: 'percentage' },
      { code: 'ALUMNI_50', discount: 50, type: 'fixed' },
    ],
    programBundles: [],
  },
  courses: institutionalCourses,
  programs: institutionalPrograms,
  communityPosts: [
    {
      id: 'ipost1',
      author: 'StateU Admissions',
      avatarUrl: 'https://picsum.photos/seed/stateu-logo/200/60',
      timestamp: '8 hours ago',
      content: 'Welcome, new and prospective cohorts! Feel free to reach out to Academic Registry regarding programs or campus accreditation.',
      likes: 55,
      comments: 12,
    },
    {
      id: 'ipost2',
      author: 'Alice Johnson (Admin)',
      avatarUrl: 'https://i.pravatar.cc/150?u=alicej',
      timestamp: '2 days ago',
      content: 'Registration for the upcoming "Advanced Cloud Architecture" academic cohort is now open.',
      likes: 31,
      comments: 4,
    },
  ],
  rolePermissions: {
    Owner: { editProfile: true, manageCourses: true, viewAnalytics: true, manageTeam: true },
    Admin: { editProfile: true, manageCourses: true, viewAnalytics: true, manageTeam: false },
    'Billing Manager': { editProfile: false, manageCourses: false, viewAnalytics: true, manageTeam: false },
  },
  instructorVerifications: [
    { id: 'iv1', name: 'Dr. Alan Grant', email: 'alan.g@example.com', submittedDate: '2024-07-20' },
    { id: 'iv2', name: 'Dr. Ellie Sattler', email: 'ellie.s@example.com', submittedDate: '2024-07-18' },
  ],
};

export const institutionSubscriptionTiers: SubscriptionTier[] = [
  {
    name: 'Starter Visibility Plan',
    price: 499,
    idealFor: 'Small educational institutions seeking entry-level academic visibility.',
    features: [
      'Sponsored Program Listings: Priority placement in academic directory searches.',
      'Basic Institutional Showcase: Featured campus highlights across partner hubs.',
      'Institution Profile Highlight: Institution profile spotlighted weekly.',
      'Performance Report: Monthly insights report on impressions and cohort engagement.',
    ],
    objective: 'Establish presence and boost visibility for accredited programs.',
    cta: 'Choose Starter Plan',
  },
  {
    name: 'Growth Amplifier Plan',
    price: 1499,
    idealFor: 'Mid-sized institutions looking to expand brand reach and program cohorts.',
    features: [
      'Premium Program Promotion: Dedicated spotlight section for top curricula.',
      'Targeted Outreach: Analytics-driven department & program recommendations.',
      'Video Showcase Slot: Promotional campus media featured for applicants.',
      'Weekly Profile Highlights: Institution profile spotlighted across categories.',
      'Advanced Analytics Dashboard: Real-time tracking of conversions and cohort KPIs.',
      'Campaign Strategy Support: Monthly consultation with academic growth team.',
    ],
    objective: 'Accelerate program enrollments and establish institutional authority.',
    cta: 'Choose Growth Plan',
    featured: true,
  },
  {
    name: 'Elite Partner Accelerator Plan',
    price: 4999,
    idealFor: 'Large universities aiming for maximum global exposure and scale.',
    features: [
      'Exclusive Network Takeover: Institution branding prominently spotlighted monthly.',
      'Featured Programs Section: Always-on placement of up to 5 flagship degrees.',
      'AI-Powered Retargeting: Automated follow-ups for prospective cohort applicants.',
      'Custom Content Campaigns: Branded articles and impact stories published across hub.',
      'Live Academic Briefings: Institutional admissions events promoted directly.',
      'Bi-Weekly Strategy Consultation: Direct advisory to optimize regional reach.',
      'Comprehensive Data Insights: Deep cohort analytics for administrative planning.',
    ],
    objective: 'Drive large-scale enrollments and position the institution as a leading academic authority.',
    cta: 'Choose Elite Plan',
  },
];
