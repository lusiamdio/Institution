export type LessonFormat = 'video' | 'reading' | 'quiz' | 'adaptive-quiz' | 'project' | 'live-session' | 'metaverse';
export type UserRole = 'institution';

export interface DiscussionPost {
  id: string;
  author: string;
  avatarUrl: string;
  timestamp: string;
  text: string;
  replies: DiscussionPost[];
}

export interface ChecklistItem {
  id: string;
  text: string;
  isCompleted: boolean;
}

export interface Resource {
  id: string;
  name: string;
  url: string;
  format: 'pdf' | 'zip' | 'link' | 'video';
}

export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  questionText: string;
  options: QuizOption[];
  correctOptionId: string;
  explanation?: string;
}

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  description?: string;
  isCompleted: boolean;
  format: LessonFormat;
  transcript?: string;
  discussion?: DiscussionPost[];
  isLocked?: boolean;
  deadline?: string;
  checklist?: ChecklistItem[];
  resources?: Resource[];
  sessionTime?: string;
  liveSessionUrl?: string;
  videoUrl?: string;
  content?: string;
  projectBrief?: string;
  questions?: QuizQuestion[];
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
  prerequisites?: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  avatarUrl: string;
  quote: string;
  rating?: number;
}

export interface CourseAnalytics {
  totalStudents: number;
  completionRate: number;
  totalRevenue: number;
  engagement: { month: string; students: number }[];
  dropoutRates: { lesson: string; dropoutPercentage: number }[];
}

export interface Coupon {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
}

export interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorImage?: string;
  instructorAvatarUrl?: string;
  instructorBio?: string;
  imageUrl: string;
  progress: number;
  category: string;
  description: string;
  modules: Module[];
  isDraft?: boolean;
  level?: 'Beginner' | 'Intermediate' | 'Advanced';
  price?: number;
  priceType?: 'free' | 'one-time' | 'subscription';
  rating?: number;
  reviews?: number;
  duration?: string;
  university?: string;
  universityLogo?: string;
  learningOutcomes?: string[];
  videoTrailerUrl?: string;
  testimonials?: Testimonial[];
  certificateType?: 'Certificate' | 'Micro-Credential' | 'Degree';
  analytics?: CourseAnalytics;
  language?: string;
  coupons?: Coupon[];
  status?: 'active' | 'upcoming' | 'archived';
  statusLabel?: 'Self-Paced' | 'Online' | 'Archived' | 'Coming Soon';
  offeredBy?: 'institution';
  institutionName?: string;
  facultyName?: string;
  campusName?: string;
  qualificationType?: string;
  instructorCredentials?: string;
  instructorCountry?: string;
}

export interface ManagedLearner {
  id: string;
  name: string;
  email: string;
  progress: number;
  lastActive: string;
  department?: string;
}

export interface InstitutionAnalytics {
  totalLearners: number;
  activeCourses: number;
  certificatesIssued: number;
  learnersPlacedInJobs: number;
  progressDistribution: { status: 'Not Started' | 'In Progress' | 'Completed'; count: number }[];
  demographicsByDepartment?: { department: string; count: number }[];
  demographicsByRegion?: { region: string; count: number }[];
  demographicsByAge?: { ageGroup: string; count: number }[];
  employerConnections?: { employer: string; learnersHired: number }[];
  totalRevenue?: number;
  revenueByCourse?: { courseId: string; revenue: number }[];
}

export interface FacultyMember {
  id: string;
  name: string;
  title: string;
  avatarUrl: string;
  bio: string;
}

export interface CampusLocation {
  id: string;
  name: string;
  address: string;
  imageUrl: string;
}

export interface InstitutionAdmin {
  id: string;
  name: string;
  email: string;
  role: 'Owner' | 'Admin' | 'Billing Manager';
  lastLogin: string;
}

export interface Discount {
  code: string;
  discount: number;
  type: 'percentage' | 'fixed';
}

export interface ProgramBundle {
  id: string;
  title: string;
  courseIds: string[];
  price: number;
}

export interface MonetizationSettings {
  pricingTiers: Array<{ id: string; name: string; price: number; description: string }>;
  scholarshipsEnabled: boolean;
  discounts: Discount[];
  programBundles: ProgramBundle[];
}

export interface Program {
  id: string;
  title: string;
  type: 'Micro-Credential' | 'Professional Certificate' | 'Degree Pathway';
  description: string;
}

export interface GalleryItem {
  id: string;
  imageUrl: string;
  caption: string;
}

export interface ImpactStory {
  id: string;
  title: string;
  author: string;
  content: string;
  imageUrl: string;
}

export interface OfficeHour {
  id: string;
  day: string;
  time: string;
  facultyName: string;
}

export interface InstitutionProfile {
  tagline: string;
  about: string;
  bannerUrl: string;
  website: string;
  social: {
    linkedin?: string;
    twitter?: string;
  };
  contact: {
    email: string;
    phone: string;
  };
  supportLinks?: {
    faq?: string;
    helpDesk?: string;
    applicationPortal?: string;
    inquiriesEmail?: string;
  };
  faculty: FacultyMember[];
  locations: CampusLocation[];
  partnerships: Array<{ name: string; logoUrl: string }>;
  videoIntroductionUrl?: string;
  gallery: GalleryItem[];
  impactStories: ImpactStory[];
  testimonials: Testimonial[];
  mentorshipProgram: {
    description: string;
    officeHours: OfficeHour[];
  };
}

export interface RolePermissions {
  [role: string]: {
    editProfile: boolean;
    manageCourses: boolean;
    viewAnalytics: boolean;
    manageTeam: boolean;
  };
}

export interface InstructorVerificationRequest {
  id: string;
  name: string;
  email: string;
  submittedDate: string;
}

export interface CommunityPost {
  id: string;
  author: string;
  avatarUrl: string;
  timestamp: string;
  content: string;
  likes: number;
  comments: number;
}

export interface FullInstitutionData {
  name: string;
  profile: InstitutionProfile;
  branding: {
    logoUrl: string;
    primaryColor: string;
  };
  settings: {
    customDomain: string;
    whiteLabel: boolean;
    multiLanguage: boolean;
    profileVisibility: 'public' | 'private';
  };
  analytics: InstitutionAnalytics;
  admins: InstitutionAdmin[];
  learners: ManagedLearner[];
  monetization: MonetizationSettings;
  courses: Course[];
  programs: Program[];
  communityPosts: CommunityPost[];
  rolePermissions: RolePermissions;
  instructorVerifications: InstructorVerificationRequest[];
}

export interface SubscriptionTier {
  name: string;
  price: number;
  idealFor: string;
  features: string[];
  objective: string;
  cta: string;
  featured?: boolean;
}
