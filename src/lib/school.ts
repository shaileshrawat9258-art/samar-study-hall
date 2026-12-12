export interface VisionPillar {
  id: 'luxury' | 'craftsmanship' | 'vision';
  title: string;
  description: string;
  explanation: string;
}

export interface ExperienceBenefitCard {
  id: string;
  title: string;
  summary: string;
  expandedDetail: string;
  iconKey: 'compass' | 'diamond' | 'sunburst' | 'arch' | 'key' | 'quill';
}

export interface ExperiencePanel {
  id: 'academics' | 'campus' | 'support';
  label: string;
  roman: string;
  theme: 'navy' | 'emerald' | 'burgundy';
  tagline: string;
  cards: [ExperienceBenefitCard, ExperienceBenefitCard, ExperienceBenefitCard];
}

export type SchoolPersonCategory = 'Teachers' | 'Students' | 'Staff';

export interface SchoolPerson {
  id: string;
  name: string;
  category: SchoolPersonCategory;
  role: string;
  department: string;
  sinceLabel: string;
  portraitUrl: string;
  focusHighlight: string;
  biography: string;
}

export interface SchoolStory {
  id: string;
  quote: string;
  author: string;
  role: string;
  categoryLabel: string;
}

export interface CampusHighlight {
  id: string;
  title: string;
  leader: string;
  category: 'Science Wing' | 'Arts Hall' | 'Student Research' | 'Athletics';
  year: string;
  highlights: string;
  location: string;
  description: string;
}

export interface ClassFeeStructure {
  id: 'k-2' | 'g-3-5' | 'g-6-8' | 'g-9-10' | 'g-11-12';
  gradeLabel: string;
  division: string;
  ageRange: string;
  classRatio: string;
  intakeSeats: number;
  assessmentRequired: string;
  registrationFee: number;
  annualTuition: number;
  labLibraryFee: number;
  activitiesMealsFee: number;
  boardingEligible: boolean;
  keyRequirements: readonly string[];
}

export interface AdmissionInput {
  applicantType: 'Parent' | 'Student';
  studentName: string;
  guardianName: string;
  email: string;
  phone: string;
  gradeClassId: ClassFeeStructure['id'];
  enrollmentMode: 'Day Scholar' | 'Boarding';
  statement: string;
}

export interface AdmissionErrors {
  studentName?: string;
  guardianName?: string;
  email?: string;
  phone?: string;
  statement?: string;
}

export interface AstrolabePose {
  rotateXDeg: number;
  rotateYDeg: number;
  rotateZDeg: number;
  innerRotateZDeg: number;
  scale: number;
  opacity: number;
}

export interface HeroSlide {
  id: string;
  imageUrl: string;
  kicker: string;
  headline: string;
  subtitle: string;
}

export interface LeadershipMessage {
  id: 'president' | 'principal';
  roleLabel: string;
  name: string;
  qualification: string;
  portraitUrl: string;
  excerpt: string;
  paragraphs: readonly string[];
  signOff: string;
}

export type NoticeCategory = 'Date Sheet' | 'Circular' | 'Compliance';

export interface SchoolNotice {
  id: string;
  dateLabel: string;
  title: string;
  category: NoticeCategory;
  summary: string;
  hasDocument: boolean;
}

export interface CalendarMilestone {
  id: string;
  dateBadge: string;
  title: string;
  timeAndVenue: string;
  detail: string;
}

export type GalleryCategory =
  | 'All'
  | 'Academics'
  | 'Cultural'
  | 'Events'
  | 'Sports'
  | 'Tours & Excursions';

export interface GalleryAlbum {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, 'All'>;
  photoCountLabel: string;
  coverUrl: string;
  photos: readonly string[];
}

export interface VideoHighlight {
  id: string;
  title: string;
  category: 'Academics' | 'Sports' | 'Cultural' | 'Events' | 'Campus';
  dateLabel: string;
  description: string;
}

export interface SchoolFacility {
  id: string;
  title: string;
  kicker: string;
  summary: string;
}

export interface BoardTopper {
  name: string;
  score: string;
  session: string;
}

export interface SportsStar {
  year: string;
  achievement: string;
  name: string;
  discipline: string;
  detail: string;
}

export interface CommitteeMember {
  sno: number;
  name: string;
  designation: string;
  background: string;
}

export interface HouseCabinet {
  houseName: string;
  colorName: string;
  colorHex: string;
  captain: string;
  viceCaptain: string;
  prefects: readonly string[];
}

export interface TransferCertificateRecord {
  admissionNo: string;
  tcNumber: string;
  studentName: string;
  fatherName: string;
  classCompleted: string;
  issueDate: string;
  status: 'Verified · Original Seal';
}

export const BOARDING_ANNUAL_FEE = 8800;
export const TRANSPORT_ANNUAL_FEE = 1400;

export const SCHOOL_IDENTITY = {
  shortName: 'Samar Study Hall',
  fullName: 'Samar Study Hall Sr. Sec. School',
  locationShort: 'Kashipur (U.S. Nagar)',
  tagline: 'English Medium Co-Educational · Estd. 2005',
  cbseAffiliationNo: '3530263',
  cbseSchoolCode: '81489',
  logoUrl: '/images/samar/logo.png',
  erpUrl: 'https://eims.techvm.in/login?schoolCode=sshksp',
  facebookHref: 'https://www.facebook.com/samarstudyhall/',
  campusArea: '9,105 Sq. M. (2-Acre Serene Campus)',
  stats: [
    { label: 'Established Year', value: '2005' },
    { label: 'Students Enrolled', value: '1500+' },
    { label: 'Qualified Educators', value: '60+' },
    { label: 'CBSE Board Results', value: '100%' },
  ],
  aboutParagraphs: [
    'Samar Study Hall is the premier school of the Samar Study Group of schools. It is an English medium Co-educational school which came into existence in the year 2005.',
    'The serene school campus stretches over 2 acres (9,105 sq. m.) in a quiet and pollution-free atmosphere on Kundeswari Road on the outskirts of Kashipur, providing an inspiring setting for every child.',
    'Affiliated to CBSE (Affiliation No. 3530263, School Code 81489), the school flourishes under Patron & President Mrs. Mukta Singh (40+ years in education) and Principal Mr. Anuj Bhatia (CBSE Master Trainer, 20+ years experience).',
  ],
  ethosStatement:
    'The school is not created to force any specialization onto a child, but to nurture natural abilities — artistic, analytical, scientific, or linguistic — developing an integrated personality imbued with character, duty, and humility.',
  anthemLines: [
    'We are the Samarians,',
    'We are the best.',
    'Dare to be always wise,',
    'Sincere and always to rise.',
    '',
    'This our motto that guides us',
    'Through life eternally.',
    'This truth we learn in our days of youth',
    'Gives us strength in fraternity.',
    '',
    'With glory glows the spirit of SSH',
    'Marking all our efforts with true success.',
    'And our Alma Mater seals us a chosen band',
    'For the glory of our land!',
  ],
} as const;

export const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'slide-1',
    imageUrl: '/images/samar/slider1.png',
    kicker: 'Established 2005 · CBSE Affiliation No: 3530263 · Kashipur (U.S. Nagar)',
    headline: 'Nurturing Young Minds Since 2005',
    subtitle:
      'Empowering excellence in education, Sanskars, and integrated character across a serene 2-acre English medium co-educational campus.',
  },
  {
    id: 'slide-2',
    imageUrl: '/images/samar/slider3.png',
    kicker: 'House System & Sports · Taekwondo · Athletics · Rowing',
    headline: 'Champions on Field & Leaders in Life',
    subtitle:
      'Representing Uttarakhand at national CBSE athletic clusters and taekwondo championships alongside vibrant house spirit.',
  },
  {
    id: 'slide-3',
    imageUrl: '/images/samar/slider5.png',
    kicker: 'CBSE Senior Secondary · Science, Commerce & Humanities',
    headline: 'Advanced Laboratories & Smart Learning',
    subtitle:
      'Dedicated Physics, Chemistry, Biology, Computer, AI & Robotics, Astronomy, and Digital Language labs across 42 smart classrooms.',
  },
];

export const LEADERSHIP_MESSAGES: readonly LeadershipMessage[] = [
  {
    id: 'president',
    roleLabel: "President's Desk · Patron",
    name: 'Mrs. Mukta Singh',
    qualification: 'M.A. · Over 40 Years in Education & Social Leadership',
    portraitUrl: '/images/samar/president.jpg',
    excerpt:
      'As we look forward to the future, we envision Samar Study Hall Sr. Sec. School as a place where excellence in education means educating the whole child.',
    paragraphs: [
      'As we look forward to the future, we envision Samar Study Hall Sr. Sec. School as a place where excellence in education means educating the whole child. We aim to provide the knowledge, skills, abilities, attitudes and beliefs that are essential for a productive and successful life.',
      'Strong communication between home and school forms the basis for the caring, nurturing, family atmosphere that is essential to our School. All children can learn, and we develop within each student the desire to know, the tools to seek, and the ability to understand and apply knowledge.',
      'Our mission is to provide a challenging, safe, caring and supportive learning environment that helps every learner realize their maximum potential and achieve excellence on the path to becoming global citizens.',
    ],
    signOff: "Mrs. Mukta Singh · President's Desk",
  },
  {
    id: 'principal',
    roleLabel: "Principal's Message · Head of Institution",
    name: 'Mr. Anuj Bhatia',
    qualification: 'M.Com., M.Sc., B.Ed., M.Ed. · CBSE Master Trainer (COE Dehradun)',
    portraitUrl: '/images/samar/principal.jpg',
    excerpt:
      '“Education is a social process. Education is growth. Education is not the preparation for life; Education is life itself.”',
    paragraphs: [
      'Today, the role of a school is not only to excel in academics but also to motivate its students to be constant learners and innovative thinkers prepared to meet life with confidence.',
      'At Samar Study Hall, it is our constant endeavor to inspire our learners and develop them into competent and responsible citizens by inculcating in them Sanskars which are the essence of our culture.',
      'The School instills life skills, positive attitude, and sportsmanship through Inter-House and Inter-School competitions, seminars, debates, and workshops. Together with parents, we work towards ensuring a meaningful learning journey for every child.',
    ],
    signOff: 'Warm regards, Anuj Bhatia · Principal',
  },
];

export const SCHOOL_NOTICES: readonly SchoolNotice[] = [
  {
    id: 'notice-1',
    dateLabel: '24 Aug 2026',
    title: 'Date Sheet I–VIII (Term 1 Examination 2026-27)',
    category: 'Date Sheet',
    summary: 'Official Term 1 assessment timetable and reporting instructions for Classes I to VIII.',
    hasDocument: true,
  },
  {
    id: 'notice-2',
    dateLabel: '24 Aug 2026',
    title: 'Date Sheet IX–XII (Term 1 Examination 2026-27)',
    category: 'Date Sheet',
    summary: 'Secondary and Senior Secondary Term 1 examination schedule across Science, Commerce & Humanities.',
    hasDocument: true,
  },
  {
    id: 'notice-3',
    dateLabel: '07 Feb 2026',
    title: 'Date Sheet for Classes I–IX & XI Final Examinations 2026',
    category: 'Date Sheet',
    summary: 'Annual final examination datesheet and morning reporting schedule.',
    hasDocument: true,
  },
  {
    id: 'notice-4',
    dateLabel: '19 Aug 2025',
    title: 'Date Sheet I–VIII (Term 1 Examination 2025-26)',
    category: 'Date Sheet',
    summary: 'Syllabus guidelines, timing, and date sheet for Term 1 primary and middle school exams.',
    hasDocument: true,
  },
  {
    id: 'notice-5',
    dateLabel: '19 Aug 2025',
    title: 'Revised Date Sheet IX–XII (Term 1 Examination)',
    category: 'Date Sheet',
    summary: 'Revised examination dates for secondary and senior secondary students.',
    hasDocument: true,
  },
  {
    id: 'notice-6',
    dateLabel: '02 May 2025',
    title: 'Date Sheet Unit Test – I (Session 2025-26)',
    category: 'Date Sheet',
    summary: 'Schedule for Unit Test 1 across primary, middle, and senior wings.',
    hasDocument: true,
  },
  {
    id: 'notice-7',
    dateLabel: '01 May 2025',
    title: 'School Summer Timing Notice',
    category: 'Circular',
    summary: 'Morning assembly and departure timings during summer session: classes commence at 7:30 AM.',
    hasDocument: false,
  },
  {
    id: 'notice-8',
    dateLabel: '23 Sep 2024',
    title: 'CBSE Board Circular Regarding SARAS 7.0 Mandatory Disclosure',
    category: 'Compliance',
    summary: 'Complete compliance document published in accordance with CBSE affiliation norms.',
    hasDocument: true,
  },
];

export const CALENDAR_MILESTONES: readonly CalendarMilestone[] = [
  {
    id: 'cal-1',
    dateBadge: 'Mar 01',
    title: 'Annual Board Examinations (Class X & XII)',
    timeAndVenue: '09:00 AM · Main Examination Hall',
    detail: 'CBSE Annual Board Examination schedule and reporting.',
  },
  {
    id: 'cal-2',
    dateBadge: 'Mar 25',
    title: 'Parent Teacher Meeting (PTM)',
    timeAndVenue: '08:30 AM – 12:30 PM · School Auditorium',
    detail: 'Session culmination and annual progress report card review.',
  },
  {
    id: 'cal-3',
    dateBadge: 'Apr 05',
    title: 'New Academic Session 2026-27 Orientation',
    timeAndVenue: '08:00 AM · Campus Ground',
    detail: 'Welcome assembly and orientation for new and returning families.',
  },
];

export const GALLERY_CATEGORIES: readonly GalleryCategory[] = [
  'All',
  'Tours & Excursions',
  'Cultural',
  'Events',
  'Academics',
  'Sports',
];

export const GALLERY_ALBUMS: readonly GalleryAlbum[] = [
  {
    id: '6',
    title: 'Crystal World Trip',
    subtitle: 'Educational and recreational excursion for Classes IX to XII.',
    category: 'Tours & Excursions',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_6_cover.jpg',
    photos: [
      '/images/samar/album_6_cover.jpg',
      '/images/samar/album_6_1.jpg',
      '/images/samar/album_6_2.jpg',
      '/images/samar/album_6_3.jpg',
      '/images/samar/album_6_4.jpg',
    ],
  },
  {
    id: '7',
    title: 'Trip To Masai Mara Water Park',
    subtitle: 'Summer excursion for Classes IV to VIII.',
    category: 'Tours & Excursions',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_7_cover.jpg',
    photos: [
      '/images/samar/album_7_cover.jpg',
      '/images/samar/album_7_1.jpg',
      '/images/samar/album_7_2.jpg',
      '/images/samar/album_7_3.jpg',
      '/images/samar/album_7_4.jpg',
    ],
  },
  {
    id: '9',
    title: 'Pool Party For Students',
    subtitle: 'Splash activity and water safety fun for Pravesh Vatika students.',
    category: 'Sports',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_9_cover.jpg',
    photos: [
      '/images/samar/album_9_cover.jpg',
      '/images/samar/album_9_1.jpg',
      '/images/samar/album_9_2.jpg',
      '/images/samar/album_9_3.jpg',
      '/images/samar/album_9_4.jpg',
    ],
  },
  {
    id: '8',
    title: 'Visit to Eat & Joy Resort',
    subtitle: 'Outdoor adventure day for Primary Classes I to III.',
    category: 'Tours & Excursions',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_8_cover.jpg',
    photos: [
      '/images/samar/album_8_cover.jpg',
      '/images/samar/album_8_1.jpg',
      '/images/samar/album_8_2.jpg',
      '/images/samar/album_8_3.jpg',
      '/images/samar/album_8_4.jpg',
    ],
  },
  {
    id: '11',
    title: "Mother's Day Celebration",
    subtitle: 'Creative tributes, cards, and cultural performances honoring mothers.',
    category: 'Cultural',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_11_cover.jpg',
    photos: [
      '/images/samar/album_11_cover.jpg',
      '/images/samar/album_11_1.jpg',
      '/images/samar/album_11_2.jpg',
      '/images/samar/album_11_3.jpg',
      '/images/samar/album_11_4.jpg',
    ],
  },
  {
    id: '10',
    title: 'Dairy Visit (Classes VI–VIII)',
    subtitle: 'Hands-on agricultural and food processing field study.',
    category: 'Tours & Excursions',
    photoCountLabel: '13 Photos',
    coverUrl: '/images/samar/album_10_cover.jpg',
    photos: [
      '/images/samar/album_10_cover.jpg',
      '/images/samar/album_10_1.jpg',
      '/images/samar/album_10_2.jpg',
      '/images/samar/album_10_3.jpg',
      '/images/samar/album_10_4.jpg',
    ],
  },
  {
    id: '13',
    title: 'Traffic Awareness Workshop',
    subtitle: 'Road safety awareness drive conducted on campus.',
    category: 'Events',
    photoCountLabel: '19 Photos',
    coverUrl: '/images/samar/album_13_cover.jpg',
    photos: [
      '/images/samar/album_13_cover.jpg',
      '/images/samar/album_13_1.jpg',
      '/images/samar/album_13_2.jpg',
      '/images/samar/album_13_3.jpg',
      '/images/samar/album_13_4.jpg',
    ],
  },
  {
    id: '12',
    title: 'Earth Day Celebration',
    subtitle: 'Plantation drives, eco-pledges, and environmental awareness activities.',
    category: 'Cultural',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_12_cover.jpg',
    photos: [
      '/images/samar/album_12_cover.jpg',
      '/images/samar/album_12_1.jpg',
      '/images/samar/album_12_2.jpg',
      '/images/samar/album_12_3.jpeg',
      '/images/samar/album_12_4.jpg',
    ],
  },
  {
    id: '14',
    title: 'Session by Wonder Brains',
    subtitle: 'Interactive STEM, memory & analytical thinking enrichment session.',
    category: 'Academics',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_14_cover.jpg',
    photos: [
      '/images/samar/album_14_cover.jpg',
      '/images/samar/album_14_1.jpg',
      '/images/samar/album_14_2.jpg',
      '/images/samar/album_14_3.jpg',
      '/images/samar/album_14_4.jpg',
    ],
  },
  {
    id: '15',
    title: 'Class XII Career Counselling',
    subtitle: 'University pathways, entrance exams & stream mentorship seminar.',
    category: 'Academics',
    photoCountLabel: '6 Photos',
    coverUrl: '/images/samar/album_15_cover.jpeg',
    photos: [
      '/images/samar/album_15_cover.jpeg',
      '/images/samar/album_15_1.jpeg',
      '/images/samar/album_15_2.jpeg',
      '/images/samar/album_15_3.jpeg',
      '/images/samar/album_15_4.jpeg',
    ],
  },
  {
    id: '18',
    title: 'Report Card Day (Classes VI–IX & XI)',
    subtitle: 'Annual PTM, academic felicitation and parent-mentor review.',
    category: 'Cultural',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_18_cover.jpg',
    photos: [
      '/images/samar/album_18_cover.jpg',
      '/images/samar/album_18_1.jpg',
      '/images/samar/album_18_2.jpg',
      '/images/samar/album_18_3.jpg',
      '/images/samar/album_18_4.jpg',
    ],
  },
  {
    id: '17',
    title: 'Report Card Day (Pravesh Vatika)',
    subtitle: 'Foundational stage milestone showcase and joyful parent interaction.',
    category: 'Cultural',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_17_cover.jpg',
    photos: [
      '/images/samar/album_17_cover.jpg',
      '/images/samar/album_17_1.jpg',
      '/images/samar/album_17_2.jpg',
      '/images/samar/album_17_3.jpg',
      '/images/samar/album_17_4.jpg',
    ],
  },
  {
    id: '16',
    title: 'Report Card Day (Classes I–V)',
    subtitle: 'Primary wing annual evaluations and scholar awards.',
    category: 'Cultural',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_16_cover.jpg',
    photos: [
      '/images/samar/album_16_cover.jpg',
      '/images/samar/album_16_1.jpg',
      '/images/samar/album_16_2.jpg',
      '/images/samar/album_16_3.jpg',
      '/images/samar/album_16_4.jpg',
    ],
  },
  {
    id: '19',
    title: 'Stargazing Night',
    subtitle: 'Evening telescope observation & astronomy club skywatch session.',
    category: 'Events',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_19_cover.jpg',
    photos: [
      '/images/samar/album_19_cover.jpg',
      '/images/samar/album_19_1.jpg',
      '/images/samar/album_19_2.jpg',
      '/images/samar/album_19_3.jpg',
      '/images/samar/album_19_4.jpg',
    ],
  },
  {
    id: '20',
    title: 'Devarpan Heritage Visit',
    subtitle: 'Guided cultural and spiritual heritage educational trip.',
    category: 'Tours & Excursions',
    photoCountLabel: '16 Photos',
    coverUrl: '/images/samar/album_20_cover.jpeg',
    photos: [
      '/images/samar/album_20_cover.jpeg',
      '/images/samar/album_20_1.jpeg',
      '/images/samar/album_20_2.jpeg',
      '/images/samar/album_20_3.jpeg',
      '/images/samar/album_20_4.jpeg',
    ],
  },
  {
    id: '21',
    title: 'Class XII Farewell 2026',
    subtitle: 'Blessing ceremony, nostalgia tributes, and valedictory celebration.',
    category: 'Events',
    photoCountLabel: '24 Photos',
    coverUrl: '/images/samar/album_21_cover.jpg',
    photos: [
      '/images/samar/album_21_cover.jpg',
      '/images/samar/album_21_1.jpg',
      '/images/samar/album_21_2.jpg',
      '/images/samar/album_21_3.jpg',
      '/images/samar/album_21_4.jpg',
    ],
  },
];

export const VIDEO_GALLERY_HIGHLIGHTS: readonly VideoHighlight[] = [
  {
    id: 'vid-1',
    title: 'Science Tech & Robotics Expo',
    category: 'Academics',
    dateLabel: '15 Mar 2025',
    description: 'Student live working models and demonstrations of eco-technology & robotics.',
  },
  {
    id: 'vid-2',
    title: 'Athletic Track & Annual Sports Meet',
    category: 'Sports',
    dateLabel: '05 Mar 2025',
    description: 'Highlights of march past, athletic races, relays, and medal ceremony.',
  },
  {
    id: 'vid-3',
    title: 'Annual Function Spectacular',
    category: 'Events',
    dateLabel: '10 Feb 2025',
    description: 'Grand thematic presentation, drama, and classical music performances.',
  },
  {
    id: 'vid-4',
    title: 'Scouts & Guides Campfire Drill',
    category: 'Events',
    dateLabel: '28 Nov 2024',
    description: 'Tenting skills, knotting, team obstacle course, and night campfire.',
  },
  {
    id: 'vid-5',
    title: 'Taekwondo & Self-Defense Drill',
    category: 'Sports',
    dateLabel: '25 Oct 2024',
    description: 'Martial arts kicks, sparring, and self-defense demonstrations on campus.',
  },
  {
    id: 'vid-6',
    title: 'School Tour & 2-Acre Aerial View',
    category: 'Campus',
    dateLabel: '15 Jan 2024',
    description: '360-degree aerial and ground perspective of the Kundeswari Road campus.',
  },
];

export const SCHOOL_FACILITIES: readonly SchoolFacility[] = [
  {
    id: 'fac-labs',
    kicker: '6 Specialized Labs',
    title: 'Science, Computer, Math & Robotics Labs',
    summary:
      'Spacious, well-equipped labs for Physics, Chemistry, Biology, Computer Science (Jr. & Sr.), Mathematics, Home Science, Robotics, and AI.',
  },
  {
    id: 'fac-lang',
    kicker: 'Audio-Visual Lab',
    title: 'Digital English Language Lab',
    summary:
      'Interactive audio-visual language lab with ergonomic seating built to sharpen spoken fluency, listening comprehension, and communication confidence.',
  },
  {
    id: 'fac-library',
    kicker: 'Knowledge Centre',
    title: 'Resource-Rich Library & Archive',
    summary:
      'Vast collection of encyclopedias, NCERT & reference texts, fiction, journals, and periodicals supporting scholarly curiosity across all grades.',
  },
  {
    id: 'fac-smart',
    kicker: '42 Classrooms (500 Sq. Ft.)',
    title: 'ICT Smart Classrooms & 100 Mbps Fiber',
    summary:
      'Interactive smart boards and LCD projectors bring 3D visualizations into daily lessons under CBSE ICT pedagogy.',
  },
  {
    id: 'fac-sports',
    kicker: 'Expansive Grounds',
    title: 'Physical Education, Sports & Taekwondo',
    summary:
      'Big play field and auditorium with coaches for Volleyball, Cricket, Football, Athletics, Badminton, Yoga, and national-level Taekwondo.',
  },
  {
    id: 'fac-arts',
    kicker: 'Performing Arts',
    title: 'Music, Dance, Art & Drama Studios',
    summary:
      'Full-time music, classical & folk dance, and fine arts educators integrated directly into the weekly school timetable.',
  },
  {
    id: 'fac-astronomy',
    kicker: 'Astrophysics Club',
    title: 'Astronomy & Space Science',
    summary:
      'Optional astronomy and skywatch classes plus stargazing nights nurturing curiosity for planetary observations and space science.',
  },
  {
    id: 'fac-outreach',
    kicker: 'Social Responsibility',
    title: 'Community Outreach & Free Medical Camps',
    summary:
      'Active partnership with Kashipur physicians and NGOs for plantation drives, road-safety awareness, and free local health check-ups.',
  },
];

export const BOARD_TOPPERS_XII: readonly BoardTopper[] = [
  { name: 'Ayush Chauhan', score: '97.8% (Science)', session: '2024–2025' },
  { name: 'Tushar Kanti', score: '96.6% (Science)', session: '2023–2024' },
  { name: 'Anshika Joshi', score: '95.4% (Science)', session: '2023–2024' },
  { name: 'Iknoor Kaur', score: '95.2% (Science)', session: '2024–2025' },
  { name: 'Ashmit Singh Saggu', score: '95.0% (Science)', session: '2024–2025' },
  { name: 'Sneha Negi', score: '94.8% (Commerce)', session: '2023–2024' },
  { name: 'Manshi', score: '92.2% (Humanities)', session: '2024–2025' },
  { name: 'Reet Chhabra', score: '92.0% (Science)', session: '2024–2025' },
  { name: 'Shreyas Rawat', score: '92.0% (Science)', session: '2024–2025' },
];

export const BOARD_TOPPERS_X: readonly BoardTopper[] = [
  { name: 'Yasham Agarwal', score: '96.2%', session: '2023–2024' },
  { name: 'Daksh', score: '94.6%', session: '2023–2024' },
  { name: 'Vanshika Agarwal', score: '94.4%', session: '2024–2025' },
  { name: 'Ishika Kandari', score: '93.6%', session: '2024–2025' },
  { name: 'Shubhroo Agarwal', score: '93.2%', session: '2023–2024' },
  { name: 'Mansi Negi', score: '93.0%', session: '2024–2025' },
  { name: 'Armaan Ansari', score: '92.6%', session: '2024–2025' },
  { name: 'Shailja Belwal', score: '92.0%', session: '2024–2025' },
];

export const SPORTS_SHINING_STARS: readonly SportsStar[] = [
  {
    year: '2024–2025',
    achievement: 'National Gold Medal — Taekwondo',
    name: 'Armaan Chauhan',
    discipline: 'Taekwondo (Under-17)',
    detail: 'CBSE National Taekwondo Championship Gold Medalist.',
  },
  {
    year: '2024–2025',
    achievement: 'Cluster Silver Medal — Athletics 800m',
    name: 'Sneha Rawat',
    discipline: 'Athletics 800m',
    detail: 'CBSE Cluster Athletics Meet 800m Silver Medalist.',
  },
  {
    year: '2023–2024',
    achievement: 'Uttarakhand State Champion — Badminton',
    name: 'Rohan Bisht',
    discipline: 'Badminton',
    detail: 'Uttarakhand State Inter-School Badminton Tournament Champion.',
  },
  {
    year: '2023–2024',
    achievement: 'North Zone Bronze Medal — Taekwondo',
    name: 'Priya Sharma',
    discipline: 'Taekwondo',
    detail: 'CBSE North Zone Taekwondo Championship Bronze Medalist.',
  },
  {
    year: '2023–2024',
    achievement: 'First Prize — Inter-School Debate',
    name: 'Devansh Joshi',
    discipline: 'Declamation & Oratory',
    detail: 'All-Uttarakhand CBSE Inter-School Declamation Competition Winner.',
  },
];

export const CBSE_MANDATORY_DISCLOSURE = {
  generalInfo: [
    { item: 'Name of the School', detail: 'SAMAR STUDY HALL SR. SEC. SCHOOL' },
    { item: 'Affiliation No.', detail: '3530263' },
    { item: 'School Code', detail: '81489' },
    {
      item: 'Complete Address',
      detail: 'Kundeshwari Road, Gangapur Gosain, Kashipur, Distt. U.S. Nagar, Uttarakhand - 244713',
    },
    { item: 'Principal Name & Qualification', detail: 'MR. ANUJ BHATIA (M.COM., B.ED.)' },
    { item: 'Official School Email', detail: 'samarstudyhall@hotmail.com' },
    { item: 'Office Contact Number', detail: '+91 6396448375 · Helpline: +91 1234567890' },
  ],
  complianceDocuments: [
    'Copies of Affiliation / Upgradation Letter & Recent Extension',
    'Societies / Trust / Company Registration & Renewal Certificate',
    'No Objection Certificate (NOC) Issued by State Government / UT',
    'Recognition Certificate under RTE Act, 2009 & Renewal',
    'Valid Building Safety Certificate (National Building Code)',
    'Valid Fire Safety Certificate Issued by Competent Authority',
    'DEO Certificate Submitted for CBSE Affiliation',
    'Valid Water, Health & Sanitation Certificates',
  ],
  staffSummary: [
    { item: 'Principal', detail: '1 (Mr. Anuj Bhatia)' },
    { item: 'Total Teaching Staff', detail: '48 Trained Graduate & Post Graduate Teachers' },
    { item: 'PGT (Post Graduate Teachers)', detail: '14' },
    { item: 'TGT (Trained Graduate Teachers)', detail: '18' },
    { item: 'PRT (Primary Teachers)', detail: '16' },
    { item: 'Teachers Section Ratio', detail: '1.5 : 1' },
    { item: 'Special Educator', detail: 'Ms. Navita Khanna' },
    { item: 'Counsellor & Wellness Teacher', detail: 'Ms. Garima Joshi' },
  ],
  infrastructure: [
    { item: 'Total Campus Area', detail: '9,105 Sq. Mtrs. (2 Acres)' },
    { item: 'Classrooms', detail: '42 Classrooms (500 Sq. Ft. Each)' },
    { item: 'Laboratories', detail: '06 Labs (Physics, Chemistry, Biology, Computer, Math, Robotics)' },
    { item: 'Internet Facility', detail: 'Yes (100 Mbps High-Speed Fiber Leased Line)' },
    { item: 'Sanitation Facilities', detail: '18 Girls Units (with Sanitary Disposal) · 18 Boys Units' },
  ],
} as const;

export const MANAGING_COMMITTEE: readonly CommitteeMember[] = [
  { sno: 1, name: 'Mukta Singh', designation: 'President', background: 'Drona Sagar, Patel Nagar, Kashipur, U.S. Nagar' },
  { sno: 2, name: 'Reena Kapoor', designation: 'Vice-President', background: 'Kapoor Farm, Bazpur Road, Kashipur' },
  { sno: 3, name: 'Anurag Kumar Singh', designation: 'Secretary', background: 'Kundeshwari, Kashipur, U.S. Nagar' },
  { sno: 4, name: 'Anil Kumar Siddhu', designation: 'Joint Secretary', background: 'Patel Nagar, Kashipur, U.S. Nagar' },
  { sno: 5, name: 'Shashank Kumar Singh', designation: 'Treasurer', background: 'Kundeshwari, Kashipur, U.S. Nagar' },
  { sno: 6, name: 'Smt. Rachna Bishnoi', designation: 'Executive Member', background: 'Nephrologist Center, Eastern Command Hospital, Kolkata' },
  { sno: 7, name: 'Sushma Bishnoi', designation: 'Executive Member', background: 'Civil Lines, Meerut, Uttar Pradesh' },
  { sno: 8, name: 'Mayank Joshi', designation: 'Executive Member', background: 'Kundeshwari, Kashipur, U.S. Nagar' },
  { sno: 9, name: 'Vishwapal Vishnoi', designation: 'Executive Member', background: 'Jaspur, U.S. Nagar, Uttarakhand' },
  { sno: 10, name: 'Anuj Bhatia', designation: 'Principal', background: 'Gurunanak Colony, Kashipur' },
  { sno: 11, name: 'Chetan Arora', designation: 'Member Principal', background: 'Principal, Kendriya Vidyalaya Kashipur' },
  { sno: 12, name: 'Rita Arora', designation: 'Parent Representative', background: 'Kashipur, U.S. Nagar' },
  { sno: 13, name: 'Nirdesh', designation: 'Parent Representative', background: 'Rajpura Rani Chaukhandi, Kashipur' },
  { sno: 14, name: 'Prabha Rawat', designation: 'Parent Representative', background: 'Bank Colony, Kashipur' },
  { sno: 15, name: 'Kulsum Jahan', designation: 'Parent Representative', background: 'Kundeshwari, Kashipur' },
  { sno: 16, name: 'Neeru Fartiyal', designation: 'Parent Representative', background: 'Ramnagar Road, Kashipur' },
];

export const HOUSE_CABINETS: readonly HouseCabinet[] = [
  {
    houseName: 'Gulmohar House',
    colorName: 'Red House',
    colorHex: '#9E1B32',
    captain: 'Harshpreet Kaur',
    viceCaptain: 'Mansi Negi',
    prefects: ['Mohd Talha', 'Shailja Belwal', 'Tejasv Arora', 'Vanshika Agarwal', 'Shakshi Das', 'Shubhangi Vats', 'Fiza'],
  },
  {
    houseName: 'Amaltash House',
    colorName: 'Yellow House',
    colorHex: '#D99B26',
    captain: 'Kashish',
    viceCaptain: 'Mankirat Kaur Rai',
    prefects: ['Ishika Kandari', 'Riddhi Rikhari', 'Harshita Saini', 'Priyanshu Negi', 'Nawab Wahidurrahman', 'Bhawna Kumari'],
  },
  {
    houseName: 'Kachnar House',
    colorName: 'Green House',
    colorHex: '#004E3C',
    captain: 'Rayna Arora',
    viceCaptain: 'Samriddhi Bhardwaj',
    prefects: ['Anushka', 'Shraddha Adhikari', 'Deeksha Rani', 'Mohd Areeb', 'Hardik Gupta', 'Sameer Malik', 'Mohd Zaid'],
  },
  {
    houseName: 'Kaner House',
    colorName: 'Blue House',
    colorHex: '#1D4ED8',
    captain: 'Vaishnavi Dubey',
    viceCaptain: 'Shubh Kashyap',
    prefects: ['Divyansh Pahwa', 'Avantika Singh', 'Priya Mata', 'Kashish Sharma', 'Prabhjot Kaur', 'Garvita Agarwal', 'Sneha Rawat'],
  },
];

export const SCHEDULE_AND_UNIFORM = {
  summerTiming: [
    '07:30 AM — Assembly Bell',
    '07:50 AM — Attendance Bell',
    '07:55 AM to 10:35 AM — Lessons I–IV',
    '10:35 AM — Recess / Refreshment Break',
    '11:00 AM to 01:40 PM — Lessons V–VIII & Departure Bell',
  ],
  winterTiming: [
    '08:30 AM — Assembly Bell',
    '08:50 AM — Attendance Bell',
    '08:55 AM to 02:30 PM — Lessons I–VIII & Departure Bell',
  ],
  mondayNote: 'On Mondays (Unit Test Day), the first 45 minutes from 07:30 AM are allocated for weekly evaluative tests.',
  officeHours: {
    timing: 'Monday to Saturday: 08:00 AM to 02:00 PM',
    holidays: 'Closed on 2nd Saturdays, 5th Saturdays, Sundays, and Gazetted Holidays.',
    principalHours: '10:00 AM to 12:00 Noon on working days (or by prior appointment).',
  },
  uniforms: [
    {
      title: 'Summer Uniform',
      items: [
        'Steel Grey Trouser / Skirt & Green Striped White Half-Sleeve Shirt',
        'School Belt, Grey Socks, Black Shoes & Maroon Patka (Sikh Boys)',
        'Green Striped White Salwar Kurta with White Dupatta (Girls Class IX & above)',
      ],
    },
    {
      title: 'Winter Uniform',
      items: [
        'Steel Grey Trouser & Green Striped White Full-Sleeve Shirt',
        'School Belt, School Tie, Grey Pullover & Double-Breasted Green Blazer',
        'Grey Woolen Socks, Black Shoes & Maroon Patka (Sikh Boys)',
      ],
    },
    {
      title: 'Sports Kit & Wednesday / Saturday House Uniform',
      items: [
        'House Colour Track Suit with White Socks & White P.T. Shoes',
        'House T-Shirts (Gulmohar Red, Amaltash Yellow, Kachnar Green, Kaner Blue) with White Trousers/Skirts',
      ],
    },
  ],
  streams:
    'Senior Secondary (Class XI–XII) offers Science, Commerce, and Humanities covering English, Physics, Chemistry, Biology, Accountancy, Business Studies, Economics, Mathematics, Computer Science, Physical Education, Home Science, Painting, History, and Political Science — plus Gurumukhi / Sanskrit as third language from Class VI.',
} as const;

export const TC_RECORDS_SAMPLE: readonly TransferCertificateRecord[] = [
  {
    admissionNo: 'SSH/2021/1042',
    tcNumber: 'TC-3530263-2025-1042',
    studentName: 'Aarav Mehra',
    fatherName: 'Rajesh Mehra',
    classCompleted: 'Class XII (Science)',
    issueDate: '18 May 2025',
    status: 'Verified · Original Seal',
  },
  {
    admissionNo: 'SSH/2020/0884',
    tcNumber: 'TC-3530263-2025-0884',
    studentName: 'Kavya Bisht',
    fatherName: 'Devendra Bisht',
    classCompleted: 'Class X',
    issueDate: '22 May 2025',
    status: 'Verified · Original Seal',
  },
  {
    admissionNo: 'SSH/2022/1319',
    tcNumber: 'TC-3530263-2026-1319',
    studentName: 'Pranav Negi',
    fatherName: 'Harish Negi',
    classCompleted: 'Class VIII',
    issueDate: '04 Apr 2026',
    status: 'Verified · Original Seal',
  },
];

export const TC_GUIDELINES: readonly string[] = [
  'Submit an official application signed by the parent/guardian to the school office.',
  'Ensure all school dues and library clearances are complete.',
  'Transfer Certificates comply with CBSE by-laws and bear the Principal signature and official seal.',
  'Typically processed within 5 to 7 working days; physical copy collection 08:30 AM – 02:00 PM.',
];

export const OFFICIAL_ADMISSION_TERMS: readonly { title: string; body: string }[] = [
  {
    title: 'Registration & Session',
    body: 'Registration fee and admission fee are non-refundable. The academic session begins in April and concludes in March.',
  },
  {
    title: 'Eligibility & Documentation',
    body: 'Granted on seat availability & interaction/assessment with Registration Form, countersigned TC (for out-of-district), Birth Certificate, Aadhaar copy, photos & marksheet.',
  },
  {
    title: 'Fee Payment Terms',
    body: 'Tuition fees are payable on a bimonthly basis (with quarterly plan summary available for families). Books, stationery & bus transport are billed separately.',
  },
];

export function filterGalleryAlbums(
  albums: readonly GalleryAlbum[],
  category: GalleryCategory
): readonly GalleryAlbum[] {
  if (category === 'All') return albums;
  return albums.filter((album) => album.category === category);
}

export function filterNotices(
  notices: readonly SchoolNotice[],
  category: 'All' | NoticeCategory
): readonly SchoolNotice[] {
  if (category === 'All') return notices;
  return notices.filter((notice) => notice.category === category);
}

export function searchTransferCertificates(
  query: string,
  searchBy: 'admissionNo' | 'candidateName',
  records: readonly TransferCertificateRecord[] = TC_RECORDS_SAMPLE
): readonly TransferCertificateRecord[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];
  return records.filter((rec) =>
    searchBy === 'admissionNo'
      ? rec.admissionNo.toLowerCase().includes(needle)
      : rec.studentName.toLowerCase().includes(needle)
  );
}

export const VISION_PILLARS: readonly VisionPillar[] = [
  {
    id: 'luxury',
    title: 'Academic Rigor',
    description:
      'Small seminar classrooms, 6 sunlit CBSE laboratories, and NEP 2020 integrated K–12 study from Pravesh Vatika to Class XII.',
    explanation:
      'With a 1.5 teacher-section ratio, interactive smart boards, and NCERT-aligned inquiry, students master Science, Commerce, Humanities, and analytical problem-solving rather than rote memorization.',
  },
  {
    id: 'craftsmanship',
    title: 'Character & Sanskars',
    description:
      'Music, classical dance, studio arts, debate, and community outreach woven directly into daily student life.',
    explanation:
      'Students live our core values across four houses — Gulmohar, Amaltash, Kachnar, and Kaner — building poise, civic duty, and humility.',
  },
  {
    id: 'vision',
    title: 'Future Readiness',
    description:
      'AI & Robotics classes, Digital English Language Lab, Astronomy, and Class XII career mentorship preparing graduates for top universities.',
    explanation:
      'From foundational coding to senior secondary research and CBSE national sports clusters, we nurture well-rounded global citizens.',
  },
];

export const EXPERIENCE_PANELS: readonly ExperiencePanel[] = [
  {
    id: 'academics',
    label: 'Academics & Labs',
    roman: '01',
    theme: 'navy',
    tagline: 'CBSE Senior Secondary streams, AI & Robotics, and 6 specialized laboratories.',
    cards: [
      {
        id: 'academics-stem',
        title: 'Science, AI & Robotics Labs',
        summary:
          'Six full-scale laboratories spanning Physics, Chemistry, Biology, Mathematics, Computer Science, Robotics & AI.',
        expandedDetail:
          'Hands-on practical experiments paired with annual Science Tech & Robotics Expos nurture empirical inquiry from middle school onward.',
        iconKey: 'compass',
      },
      {
        id: 'academics-humanities',
        title: 'Digital Language Lab & Debate',
        summary:
          'Audio-visual English Language Lab plus Hindi, Sanskrit & Gurumukhi alongside parliamentary declamation.',
        expandedDetail:
          'Ergonomic language stations sharpen listening, pronunciation, and confident public speaking for regional and inter-school tournaments.',
        iconKey: 'quill',
      },
      {
        id: 'academics-math',
        title: 'Three-Pillar Pedagogy',
        summary:
          'Involve (Project Learning), Sharp Skills (Educator Workshops), and Engage (Parent Partnership).',
        expandedDetail:
          'Guided by NEP 2020 experiential correlation, we connect classroom subjects with drama, craft, and career counseling.',
        iconKey: 'diamond',
      },
    ],
  },
  {
    id: 'campus',
    label: 'Campus & Arts',
    roman: '02',
    theme: 'emerald',
    tagline: '9,105 sq. m. green campus, national taekwondo champions, and vibrant cultural life.',
    cards: [
      {
        id: 'campus-conservatory',
        title: 'Music, Dance & Drama Hall',
        summary:
          'Dedicated instrumental, vocal, folk dance, and fine arts educators integrated into the core timetable.',
        expandedDetail:
          'Annual Function Spectaculars, Vasant Panchami recitals, and inter-house cultural galas give every student a luminous stage.',
        iconKey: 'sunburst',
      },
      {
        id: 'campus-athletics',
        title: 'Athletics & Taekwondo',
        summary:
          'Expansive playfields for Cricket, Football, Volleyball, Badminton, Yoga & Championship Taekwondo.',
        expandedDetail:
          'Samarians proudly earn CBSE Cluster and National medals in under-17 Taekwondo, 800m athletics, and state badminton.',
        iconKey: 'arch',
      },
      {
        id: 'campus-libraries',
        title: 'Knowledge Centre & Astronomy',
        summary:
          'Resource-rich library alongside optional Astronomy & Space Science skywatch evenings.',
        expandedDetail:
          'Encyclopedias, journals, and campus stargazing nights spark lifelong scientific imagination.',
        iconKey: 'key',
      },
    ],
  },
  {
    id: 'support',
    label: 'Student Care',
    roman: '03',
    theme: 'burgundy',
    tagline: 'Dedicated pastoral care, In-House ERP transparency, and parent partnership.',
    cards: [
      {
        id: 'support-advising',
        title: 'Counselling & Special Education',
        summary:
          'On-campus Counsellor Ms. Garima Joshi and Special Educator Ms. Navita Khanna supporting student wellbeing.',
        expandedDetail:
          'Individual guidance, regular PTMs, and compassionate mentoring ensure every child thrives emotionally and academically.',
        iconKey: 'key',
      },
      {
        id: 'support-counseling',
        title: 'Class XII Career Mentorship',
        summary:
          'Structured career counseling seminars, university readiness, and board exam mastery (100% pass record).',
        expandedDetail:
          'Dedicated mentorship across Science, Commerce, and Humanities has produced consecutive 96%–97.8% CBSE board toppers.',
        iconKey: 'compass',
      },
      {
        id: 'support-dining',
        title: 'Health Camps & Social Service',
        summary:
          'NGO outreach, traffic safety drives, plantation rallies, and free medical check-up camps for Kashipur families.',
        expandedDetail:
          'Instills empathy and social accountability alongside safe campus transport and clean amenities.',
        iconKey: 'sunburst',
      },
    ],
  },
];

export const SCHOOL_PEOPLE: readonly SchoolPerson[] = [
  {
    id: 'mrs-mukta-singh',
    name: 'Mrs. Mukta Singh',
    category: 'Staff',
    role: 'Patron & President',
    department: 'School Governance',
    sinceLabel: '40+ Years Educational Leadership',
    portraitUrl: '/images/samar/president.jpg',
    focusHighlight: 'Whole-child vision, civic outreach & academic standards since 2005',
    biography:
      'Founder-Patron guiding Samar Study Hall Sr. Sec. School with over 40 years of educational and social leadership across Kashipur and civic NGOs.',
  },
  {
    id: 'mr-anuj-bhatia',
    name: 'Mr. Anuj Bhatia',
    category: 'Staff',
    role: 'Principal',
    department: 'Head of Institution · CBSE Master Trainer',
    sinceLabel: '25+ Years Senior Administration',
    portraitUrl: '/images/samar/principal.jpg',
    focusHighlight: 'CBSE Master Trainer (COE Dehradun), Sanskars & 100% Board Results',
    biography:
      'Principal (M.Com., M.Sc., B.Ed., M.Ed.) and CBSE Master Trainer cultivating confident, value-rooted scholars and inter-school achievers.',
  },
  {
    id: 'mr-tanzeem-khan',
    name: 'Mr. Tanzeem Khan',
    category: 'Teachers',
    role: 'Senior Chair of Physics & Mathematics',
    department: 'Upper School Science',
    sinceLabel: '25 Years of Experience',
    portraitUrl: '/src/assets/images/school_science_teacher_1796971036451.jpg',
    focusHighlight: 'Senior Physics Lab, Olympiad Mentorship & Student Robotics Guild',
    biography:
      'Brings 25 years of teaching experience, leading hands-on physics experiments and coaching Samar Study Hall’s robotics and astronomy scholars.',
  },
  {
    id: 'mrs-runa-tabazzum',
    name: 'Mrs. Runa Tabazzum',
    category: 'Teachers',
    role: 'Senior Chair of Literature & History',
    department: 'Humanities Faculty',
    sinceLabel: '20 Years of Experience',
    portraitUrl: '/src/assets/images/school_humanities_teacher_1796971037182.jpg',
    focusHighlight: 'Grade 9–12 Humanities Seminars & Inter-School Parliamentary Debate',
    biography:
      'Brings 20 years of teaching experience guiding students through classic and modern literature while directing the campus debate union.',
  },
  {
    id: 'mr-manu-agarwal',
    name: 'Mr. Manu Agarwal & Mrs. Shalini Sharma',
    category: 'Staff',
    role: 'Vice Principal & School Coordinator',
    department: 'Academic Operations (M.Sc. / M.A., B.Ed.)',
    sinceLabel: '18+ Years Experience',
    portraitUrl: '/src/assets/images/school_staff_counselor_1796971039075.jpg',
    focusHighlight: 'CBSE NEP 2020 Assessment Coordination & Junior/Senior Wing Operations',
    biography:
      'Lead daily academic schedules, teacher workshops, parent consultations, and CBSE examination coordination alongside Junior Wing Head Mistress Mrs. Paramjit Kaur Gill.',
  },
  {
    id: 'samarian-prefects',
    name: 'Samarian Student Council & Toppers',
    category: 'Students',
    role: 'House Captains & Board Toppers',
    department: 'Gulmohar · Amaltash · Kachnar · Kaner',
    sinceLabel: 'Session 2025–2026',
    portraitUrl: '/src/assets/images/school_student_scholars_1796971038199.jpg',
    focusHighlight: '35 Elected House Prefects, 97.8% Class XII Toppers & National Taekwondo',
    biography:
      'Led by House Captains Harshpreet Kaur, Kashish, Rayna Arora, and Vaishnavi Dubey alongside CBSE Class XII & X board toppers and athletic medalists.',
  },
];

export const SCHOOL_STORIES: readonly SchoolStory[] = [
  {
    id: 'story-1',
    quote:
      'As we look forward to the future, we envision Samar Study Hall Sr. Sec. School as a place where excellence in education means educating the whole child — uniting strong home-school trust with joyful learning.',
    author: 'Mrs. Mukta Singh',
    role: 'President & Patron, Samar Study Hall Sr. Sec. School (Est. 2005)',
    categoryLabel: "President's Vision",
  },
  {
    id: 'story-2',
    quote:
      'Education is growth and life itself. By blending CBSE academic rigor with Sanskars, inter-house sports, and Mr. Tanzeem Khan and Mrs. Runa Tabazzum’s mentorship, Samarians step forward ready for life.',
    author: 'Mr. Anuj Bhatia',
    role: 'Principal · CBSE Master Trainer (COE Dehradun)',
    categoryLabel: "Principal's Perspective",
  },
  {
    id: 'story-3',
    quote:
      'Representing Samar Study Hall at CBSE National Taekwondo and winning 97.8% in Class XII Science showed us that teachers here invest personally in every dream — in classrooms, labs, and on the sports field.',
    author: 'Ayush Chauhan & Armaan Chauhan',
    role: 'Class XII Topper (97.8%) & National Gold Medalist',
    categoryLabel: 'Samarian Pride',
  },
];

export const CAMPUS_HIGHLIGHTS: readonly CampusHighlight[] = [
  {
    id: 'camp-1',
    title: 'Physics, Robotics & Astronomy Pavilion',
    leader: 'Mr. Tanzeem Khan & Science Faculty',
    category: 'Science Wing',
    year: 'Est. 2005 · Expanded 2024',
    highlights: '6 Specialized Labs, Telescope Skywatch & AI Coding Workstations',
    location: 'Kundeswari Road Campus, Kashipur',
    description:
      'Equipped for student astronomy nights, annual Science Tech Expos, laser optics experiments, and CBSE Senior Secondary research.',
  },
  {
    id: 'camp-2',
    title: 'Auditorium & Cultural Performing Wing',
    leader: 'Music, Dance & Fine Arts Faculty',
    category: 'Arts Hall',
    year: 'Annual Function Series',
    highlights: 'Stage Auditorium, Instrumental Studios & Art Exhibition Hall',
    location: 'Central Academic Block',
    description:
      'Hosts Annual Function Spectaculars, Vasant Panchami recitals, inter-school declamation competitions, and parent assemblies.',
  },
  {
    id: 'camp-3',
    title: 'Wonder Brains & Career Readiness Cell',
    leader: 'Mrs. Shalini Sharma & Ms. Garima Joshi',
    category: 'Student Research',
    year: '2025–2026',
    highlights: 'Class XII Career Counselling, Digital Language Lab & STEM Workshops',
    location: 'Senior Wing & Library Centre',
    description:
      'Guides students through analytical reasoning workshops, university preparation, and holistic NEP 2020 skill enrichment.',
  },
  {
    id: 'camp-4',
    title: '2-Acre Sports & Taekwondo Grounds',
    leader: 'Physical Education & Martial Arts Coaches',
    category: 'Athletics',
    year: 'State & National Laurels',
    highlights: 'Athletic Track, Cricket, Volleyball, Badminton & Taekwondo Mat',
    location: 'South Playfield Complex',
    description:
      'Home to CBSE National Taekwondo medalists, state badminton champions, and spirited four-house tournaments.',
  },
];

export const CLASS_FEE_STRUCTURES: readonly ClassFeeStructure[] = [
  {
    id: 'k-2',
    gradeLabel: 'Pravesh Vatika – Grade 2',
    division: 'Foundational & Early Years',
    ageRange: '3.5 to 8 years',
    classRatio: '12 : 1',
    intakeSeats: 40,
    assessmentRequired: 'Joyful Interaction & Parent Conversation',
    registrationFee: 250,
    annualTuition: 12400,
    labLibraryFee: 650,
    activitiesMealsFee: 1100,
    boardingEligible: false,
    keyRequirements: [
      'Child meets CBSE / NEP 2020 foundational age eligibility',
      'Certified Birth Certificate (Municipal Board / Registrar of Births)',
      'Aadhaar Card copy & two recent passport-size photos (student & parents)',
      'Friendly parent & child welcome interaction with Early Years faculty',
    ],
  },
  {
    id: 'g-3-5',
    gradeLabel: 'Grades 3 – 5',
    division: 'Primary Wing',
    ageRange: '8 to 11 years',
    classRatio: '15 : 1',
    intakeSeats: 48,
    assessmentRequired: 'Foundational English, Hindi & Math Readiness',
    registrationFee: 300,
    annualTuition: 14200,
    labLibraryFee: 850,
    activitiesMealsFee: 1250,
    boardingEligible: false,
    keyRequirements: [
      'Previous year Progress Report / Marksheet',
      'Original Transfer Certificate (countersigned for out-of-district students)',
      'Age-appropriate literacy & numeracy interaction',
      'Copy of Aadhaar Card & certified Birth Certificate',
    ],
  },
  {
    id: 'g-6-8',
    gradeLabel: 'Grades 6 – 8',
    division: 'Middle School (3rd Language Track)',
    ageRange: '11 to 14 years',
    classRatio: '18 : 1',
    intakeSeats: 56,
    assessmentRequired: 'English, Math, Science Check & Student Meet',
    registrationFee: 350,
    annualTuition: 16800,
    labLibraryFee: 1100,
    activitiesMealsFee: 1350,
    boardingEligible: false,
    keyRequirements: [
      'Official report cards from the previous two classes',
      'Original Transfer Certificate upon seat confirmation',
      'Selection of 3rd Language option (Sanskrit or Gurumukhi)',
      'Student & parent meeting with Middle School Coordinator',
    ],
  },
  {
    id: 'g-9-10',
    gradeLabel: 'Grades 9 – 10',
    division: 'Secondary Wing (CBSE Board)',
    ageRange: '14 to 16 years',
    classRatio: '20 : 1',
    intakeSeats: 64,
    assessmentRequired: 'CBSE Admission Assessment & Principal Review',
    registrationFee: 400,
    annualTuition: 19400,
    labLibraryFee: 1400,
    activitiesMealsFee: 1400,
    boardingEligible: true,
    keyRequirements: [
      'Official Class VIII / IX marksheets and countersigned Transfer Certificate',
      'Entrance assessment in English, Mathematics & Science',
      'Aadhaar Card copy, Birth Certificate & recent passport photographs',
      'Parent & student interview with Principal Mr. Anuj Bhatia',
    ],
  },
  {
    id: 'g-11-12',
    gradeLabel: 'Grades 11 – 12',
    division: 'Senior Secondary (Science / Commerce / Humanities)',
    ageRange: '16 to 18 years',
    classRatio: '18 : 1',
    intakeSeats: 60,
    assessmentRequired: 'Stream Placement Review & Class X Board Merit',
    registrationFee: 450,
    annualTuition: 21800,
    labLibraryFee: 1650,
    activitiesMealsFee: 1500,
    boardingEligible: true,
    keyRequirements: [
      'Class X CBSE / equivalent Board Marksheet & Migration / Transfer Certificate',
      'Stream selection: Science (PCM/PCB), Commerce, or Humanities',
      'Counselling session on optional CS, PE, Painting & Astronomy electives',
      'Formal review with Senior Wing Head & Principal',
    ],
  },
];

export const GENERAL_ADMISSION_DOCUMENTS: readonly string[] = [
  'Duly completed Admission Registration Form (Parent/Guardian or Student)',
  'Original Transfer Certificate (countersigned by CBSE/State authority for out-of-district)',
  'Certified Birth Certificate (issued by Municipal Board or Registrar of Births)',
  'Copy of Aadhaar Card and previous year’s Progress Report / Marksheet',
  'Recent passport-size photographs of the student and parents',
  'Note: Registration and admission fees are non-refundable; tuition fees are payable bimonthly.',
];

export const ADMISSION_TIMELINE_STEPS: readonly {
  step: string;
  title: string;
  timing: string;
  detail: string;
}[] = [
  {
    step: '01',
    title: 'Submit Request for Admission',
    timing: 'Session April – March',
    detail: 'Parents or students complete the online request form and choose the target class or stream.',
  },
  {
    step: '02',
    title: 'Campus Visit & Documents',
    timing: 'Mon–Sat · 08:00 AM–02:00 PM',
    detail: 'Submit Birth Certificate, Aadhaar, TC, and prior marksheets while touring Kundeswari Road labs & grounds.',
  },
  {
    step: '03',
    title: 'Interaction & Assessment',
    timing: 'Scheduled Slots',
    detail: 'Grade-appropriate assessment plus meeting with Principal (10:00 AM – 12:00 Noon).',
  },
  {
    step: '04',
    title: 'Fee Confirmation & Enrollment',
    timing: 'Official Receipt',
    detail: 'Seat confirmation via Cash, Cheque, or Digital mode; bimonthly tuition cycle activation.',
  },
];

export function calculateClassFeeTotal(
  fee: ClassFeeStructure,
  options: { boarding?: boolean; transport?: boolean } = {}
): {
  baseAnnualTotal: number;
  optionalFeesTotal: number;
  grandAnnualTotal: number;
  quarterlyInstallment: number;
} {
  const baseAnnualTotal =
    fee.registrationFee + fee.annualTuition + fee.labLibraryFee + fee.activitiesMealsFee;
  const boardingCost = options.boarding && fee.boardingEligible ? BOARDING_ANNUAL_FEE : 0;
  const transportCost = options.transport ? TRANSPORT_ANNUAL_FEE : 0;
  const optionalFeesTotal = boardingCost + transportCost;
  const grandAnnualTotal = baseAnnualTotal + optionalFeesTotal;
  const quarterlyInstallment = Math.round(grandAnnualTotal / 4);
  return {
    baseAnnualTotal,
    optionalFeesTotal,
    grandAnnualTotal,
    quarterlyInstallment,
  };
}

export function nextExperienceIndex(current: number, direction: 1 | -1, total: number): number {
  if (total <= 0) return 0;
  return (current + direction + total) % total;
}

export function validateAdmissionInput(input: AdmissionInput): AdmissionErrors {
  const errors: AdmissionErrors = {};

  if (!input.studentName.trim() || input.studentName.trim().length < 2) {
    errors.studentName = 'Please enter the student’s full name.';
  }

  if (!input.guardianName.trim() || input.guardianName.trim().length < 2) {
    errors.guardianName = 'Please enter a parent or guardian’s full name.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid contact email address.';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid telephone number (at least 7 digits).';
  }

  if (!input.statement.trim() || input.statement.trim().length < 20) {
    errors.statement =
      'Please share a short note about the student’s academic interests or background (at least 20 characters).';
  }

  return errors;
}

export function createAdmissionReference(
  studentName: string,
  gradeClassId: ClassFeeStructure['id']
): string {
  const namePart = studentName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, 3)
    .padEnd(3, 'S');
  const gradePart = gradeClassId.toUpperCase().replace(/[^A-Z0-9]/g, '');
  return `SSH-2026-${namePart}-${gradePart}`;
}

export function computeAstrolabePose(progress: number): AstrolabePose {
  const p = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  const rotateXDeg = Math.round(Math.sin(p * Math.PI * 3.2) * 34);
  const rotateYDeg = Math.round(Math.cos(p * Math.PI * 2.5 + Math.PI / 2) * 42);
  const rotateZDeg = Math.round(p * 420);
  const innerRotateZDeg = Math.round(-p * 300);
  const scale = Number((0.98 + Math.sin(p * Math.PI) * 0.16).toFixed(3));
  const opacity = p < 0.08 ? 0.36 : p > 0.88 ? 0.42 : 0.92;
  return {
    rotateXDeg,
    rotateYDeg,
    rotateZDeg,
    innerRotateZDeg,
    scale,
    opacity,
  };
}

export const SCHOOL_CONTACT_CHANNELS = {
  mobileDisplay: '+91 1234567890',
  mobileHref: 'tel:+911234567890',
  officePhoneDisplay: '+91 6396448375',
  officePhoneHref: 'tel:+916396448375',
  whatsappDisplay: '+91 1234567890',
  whatsappHref: 'https://wa.me/911234567890',
  gmail: 'samarstudyhall2005@gmail.com',
  gmailHref: 'mailto:samarstudyhall2005@gmail.com',
  officialEmail: 'samarstudyhall@hotmail.com',
  officialEmailHref: 'mailto:samarstudyhall@hotmail.com',
  instagramHandle: '@samarstudyhall',
  instagramHref: 'https://instagram.com/samarstudyhall',
  facebookHref: 'https://www.facebook.com/samarstudyhall/',
  officeHours: 'Mon – Sat · 08:00 AM – 02:00 PM (Principal: 10 AM – 12 PM)',
  campusAddress: 'Gangapur Gosain, Kundeswari Road, Kashipur, Dist. U.S. Nagar, Uttarakhand - 244713',
} as const;

export interface ParentQueryInput {
  senderName: string;
  phone: string;
  email: string;
  topic: string;
  message: string;
}

export interface ParentQueryErrors {
  senderName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function validateQueryInput(input: ParentQueryInput): ParentQueryErrors {
  const errors: ParentQueryErrors = {};

  if (!input.senderName.trim() || input.senderName.trim().length < 2) {
    errors.senderName = 'Please enter your full name.';
  }

  const digitsOnly = input.phone.replace(/\D/g, '');
  if (digitsOnly.length < 7) {
    errors.phone = 'Please enter a valid mobile or WhatsApp number.';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (input.email.trim() && !emailRegex.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address or leave blank.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please enter your question or query (at least 10 characters).';
  }

  return errors;
}

export function createQueryReference(senderName: string): string {
  const namePart = senderName
    .trim()
    .toUpperCase()
    .replace(/[^A-Z]/g, '')
    .slice(0, 3)
    .padEnd(3, 'Q');
  const dayCode = String(new Date().getDate()).padStart(2, '0');
  return `QRY-2026-${namePart}-${dayCode}`;
}

export function parseSpreadsheetId(rawInput: string): string | null {
  const trimmed = rawInput.trim();
  if (!trimmed) return null;

  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  if (urlMatch?.[1]) {
    return urlMatch[1];
  }

  if (/^[a-zA-Z0-9-_]{20,}$/.test(trimmed)) {
    return trimmed;
  }

  return null;
}

export const ADMISSION_SHEET_TAB = 'Admissions';
export const QUERY_SHEET_TAB = 'Parent Queries';

export const ADMISSION_SHEET_HEADERS = [
  'Submitted At',
  'Reference ID',
  'Applicant Role',
  'Student Name',
  'Parent / Guardian Name',
  'Email',
  'Phone',
  'Grade Class',
  'Enrollment Mode',
  'Annual Fee Quote',
  'Notes',
] as const;

export const QUERY_SHEET_HEADERS = [
  'Submitted At',
  'Query Ref',
  'Parent / Visitor Name',
  'Phone / WhatsApp',
  'Email',
  'Query Topic',
  'Message',
] as const;

export function formatAdmissionSheetRow(params: {
  submittedAt: string;
  referenceId: string;
  input: AdmissionInput;
  gradeLabel: string;
  annualFeeQuote: number;
}): string[] {
  return [
    params.submittedAt,
    params.referenceId,
    params.input.applicantType,
    params.input.studentName.trim(),
    params.input.guardianName.trim(),
    params.input.email.trim(),
    params.input.phone.trim(),
    params.gradeLabel,
    params.input.enrollmentMode,
    `$${params.annualFeeQuote.toLocaleString('en-US')}`,
    params.input.statement.trim(),
  ];
}

export function formatQuerySheetRow(params: {
  submittedAt: string;
  referenceId: string;
  input: ParentQueryInput;
}): string[] {
  return [
    params.submittedAt,
    params.referenceId,
    params.input.senderName.trim(),
    params.input.phone.trim(),
    params.input.email.trim() || '—',
    params.input.topic.trim() || 'General Inquiry',
    params.input.message.trim(),
  ];
}

export interface VirtualTourHotspot {
  id: string;
  label: string;
  zone: string;
  summary: string;
  xPercent: number;
  yPercent: number;
}

export interface VirtualTourViewpoint {
  id: 'library' | 'science-labs' | 'sports-grounds';
  title: string;
  subtitle: string;
  locationCode: string;
  capacityLabel: string;
  description: string;
  imageUrl: string;
  defaultYawDeg: number;
  hotspots: readonly VirtualTourHotspot[];
}

export const VIRTUAL_TOUR_VIEWPOINTS: readonly VirtualTourViewpoint[] = [
  {
    id: 'library',
    title: 'Central Research Library',
    subtitle: 'Quiet Seminar Reading Wing & Digital Catalogue',
    locationCode: 'Wing B · First Floor',
    capacityLabel: '12,000+ Volumes · 84 Reading Seats',
    description:
      'Sunlit mahogany shelving, quiet scholar tables with warm task lighting, reference encyclopedias, periodicals, and curated NEET/JEE/CUET preparation archives.',
    imageUrl: '/images/samar/panorama_library.jpg',
    defaultYawDeg: 180,
    hotspots: [
      {
        id: 'lib-reference',
        label: 'Reference & Olympiad Archive',
        zone: 'East Gallery',
        summary: 'Over 4,200 senior secondary reference titles, encyclopedias, and competitive exam digests.',
        xPercent: 24,
        yPercent: 52,
      },
      {
        id: 'lib-rotunda',
        label: 'Silent Seminar Reading Tables',
        zone: 'Center Nave',
        summary: 'Dedicated quiet study seating for Senior Secondary students with warm glare-free desk lamps.',
        xPercent: 52,
        yPercent: 66,
      },
      {
        id: 'lib-mezzanine',
        label: 'Periodicals & Digital Journals',
        zone: 'Upper Stacks',
        summary: 'Curated science magazines, newspapers, literary journals, and catalogue terminals.',
        xPercent: 78,
        yPercent: 44,
      },
    ],
  },
  {
    id: 'science-labs',
    title: 'CBSE Science & Robotics Labs',
    subtitle: 'Physics, Chemistry, Biology & STEM Innovation Wing',
    locationCode: 'Academic Block · Level 2',
    capacityLabel: '6 Dedicated CBSE Labs · 40 Benches Each',
    description:
      'Full-scale CBSE Senior Secondary experimental stations equipped with brass optical microscopes, fume safety stations, and hands-on Robotics & AI workbenches.',
    imageUrl: '/images/samar/panorama_science_lab.jpg',
    defaultYawDeg: 165,
    hotspots: [
      {
        id: 'lab-optics',
        label: 'Physics & Optical Benches',
        zone: 'West Window Bay',
        summary: 'Precision optical benches, digital multimeters, resonance apparatus, and dark-room optics gear.',
        xPercent: 20,
        yPercent: 58,
      },
      {
        id: 'lab-bio',
        label: 'Biology & Microscopy Island',
        zone: 'Center Bench',
        summary: '40 compound & stereoscopic microscopes with preserved botanical/zoological specimen collections.',
        xPercent: 50,
        yPercent: 64,
      },
      {
        id: 'lab-robotics',
        label: 'AI, Coding & Robotics Station',
        zone: 'East STEM Wall',
        summary: 'Microcontroller kits, robotic arms, and smart interactive boards for Wonder Brains STEM expos.',
        xPercent: 82,
        yPercent: 54,
      },
    ],
  },
  {
    id: 'sports-grounds',
    title: '2-Acre Sports Grounds & Track',
    subtitle: 'Athletics Oval, Cricket Pitch & Championship Courts',
    locationCode: 'Kashipur 9,105 Sq. M. Campus',
    capacityLabel: '400m Track · Cricket Oval · Taekwondo Arena',
    description:
      'Sprawling pollution-free outdoor athletic arena hosting CBSE Cluster Athletics, Inter-House Cricket, Basketball championships, Football, and morning Yoga drills.',
    imageUrl: '/images/samar/panorama_sports_ground.jpg',
    defaultYawDeg: 190,
    hotspots: [
      {
        id: 'sports-courts',
        label: 'Basketball & Tennis Courts',
        zone: 'South-West Courts',
        summary: 'All-weather paved basketball, badminton, and volleyball courts for daily coaching & tournaments.',
        xPercent: 22,
        yPercent: 72,
      },
      {
        id: 'sports-oval',
        label: 'Cricket Pitch & 400m Track',
        zone: 'Main Green Oval',
        summary: 'Competition turf wicket inside a full synthetic red athletics oval built for house meets.',
        xPercent: 54,
        yPercent: 58,
      },
      {
        id: 'sports-pavilion',
        label: 'Main Academic Pavilion & Terrace',
        zone: 'North Facade',
        summary: 'Main school complex housing the Taekwondo martial arts mat hall and spectators seating gallery.',
        xPercent: 76,
        yPercent: 38,
      },
    ],
  },
];

export function normalizePanoramaYaw(deg: number): number {
  if (!Number.isFinite(deg)) return 0;
  const mod = deg % 360;
  return mod < 0 ? mod + 360 : mod;
}

export function stepTourViewpoint(currentIdx: number, dir: 1 | -1, total: number): number {
  if (total <= 0) return 0;
  return ((currentIdx + dir) % total + total) % total;
}

export function computeCursorBearingDeg(dx: number, dy: number): number {
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) return 0;
  if (dx === 0 && dy === 0) return 0;
  const rad = Math.atan2(dy, dx);
  return Math.round((rad * 180) / Math.PI + 90);
}

export interface IntroChoreographyState {
  phase: 'drop' | 'descend' | 'docked' | 'ready';
  progressPct: number;
  logoOffsetY: number;
  logoScale: number;
  portalAperture: number;
  portalLocked: boolean;
  enterUnlocked: boolean;
}

export function computeIntroChoreography(rawProgress: number): IntroChoreographyState {
  const p = Math.min(1, Math.max(0, Number.isFinite(rawProgress) ? rawProgress : 0));
  const progressPct = Math.round(p * 100);

  let phase: IntroChoreographyState['phase'] = 'drop';
  if (p >= 0.88) phase = 'ready';
  else if (p >= 0.74) phase = 'docked';
  else if (p >= 0.22) phase = 'descend';

  // Grand school crest drops from upper halo (-210px) smoothly into centered Arch Portal Sanctuary (0px)
  const dropProgress = Math.min(1, p / 0.78);
  const easedDrop = 1 - Math.pow(1 - dropProgress, 2.25);
  const logoOffsetY = Math.round(-210 * (1 - easedDrop)) || 0;

  // Starts bold (1.28x) and nests cleanly inside the glowing circular sanctuary (0.86x)
  const logoScale = Number((1.28 - easedDrop * 0.42).toFixed(3));

  // Sanctuary outer rings bloom open during descent, then lock into a luminous golden seal
  let portalAperture = 0.28;
  if (p < 0.74) {
    portalAperture = Math.min(1, 0.28 + (p / 0.62) * 0.72);
  } else {
    portalAperture = Math.max(0.84, 1 - ((p - 0.74) / 0.26) * 0.16);
  }

  return {
    phase,
    progressPct,
    logoOffsetY,
    logoScale,
    portalAperture: Number(portalAperture.toFixed(3)),
    portalLocked: p >= 0.76,
    enterUnlocked: p >= 0.85,
  };
}

export type SchoolPageId =
  | 'home'
  | 'about'
  | 'notices'
  | 'admissions'
  | 'academics'
  | 'virtual-tour'
  | 'gallery'
  | 'faculty'
  | 'contact';

export const SCHOOL_PAGE_PATHS: Record<SchoolPageId, string> = {
  home: '/',
  about: '/about',
  notices: '/notices',
  admissions: '/admissions',
  academics: '/academics',
  'virtual-tour': '/virtual-tour',
  gallery: '/gallery',
  faculty: '/faculty',
  contact: '/contact',
};

export interface DedicatedPageMeta {
  id: SchoolPageId;
  code: string;
  title: string;
  eyebrow: string;
  description: string;
  highlightMetric: string;
  ctaLabel: string;
  tone: 'crimson' | 'navy' | 'gold' | 'light';
}

export const SCHOOL_PAGE_META: Record<SchoolPageId, DedicatedPageMeta> = {
  home: {
    id: 'home',
    code: '00',
    title: 'Samar Study Hall Sr. Sec. School',
    eyebrow: 'Kashipur · Est. 2005 · CBSE Affiliation 3530263',
    description:
      'Welcome to our 2-acre green co-educational campus committed to holistic excellence, Sanskars, and 100% CBSE board results.',
    highlightMetric: '2-Acre Campus',
    ctaLabel: 'School Home',
    tone: 'navy',
  },
  about: {
    id: 'about',
    code: '01',
    title: 'About, Leadership & Educational Vision',
    eyebrow: 'Heritage Since 2005 · Guiding Vision',
    description:
      'Discover our two-acre Kashipur campus, read messages from President Mrs. Mukta Singh and Principal Mr. Anuj Bhatia, explore our three foundational pillars, and browse student experience chapters.',
    highlightMetric: 'President & Principal Desks',
    ctaLabel: 'Explore About & Vision',
    tone: 'light',
  },
  notices: {
    id: 'notices',
    code: '02',
    title: 'Official Notices, Date Sheets & Calendar',
    eyebrow: 'Circulars · Examinations · PTM',
    description:
      'Stay updated with official term date sheets (Classes I–XII), holiday notifications, PTM milestones, and quick digital gateways.',
    highlightMetric: `${SCHOOL_NOTICES.length} Live Notices`,
    ctaLabel: 'Open Notices Desk',
    tone: 'crimson',
  },
  admissions: {
    id: 'admissions',
    code: '03',
    title: 'Admissions, Class Fees & Online Application',
    eyebrow: 'Session 2026–27 · Pravesh Vatika to Class XII',
    description:
      'Calculate transparent quarterly & annual K–12 class fee schedules, verify document rules, and request admission with automatic Google Sheets sync.',
    highlightMetric: 'Interactive K–12 Fee Plan',
    ctaLabel: 'Request Admission',
    tone: 'gold',
  },
  'virtual-tour': {
    id: 'virtual-tour',
    code: '04',
    title: '360° Interactive Virtual Campus Tour',
    eyebrow: 'Panoramic Exploration · Kashipur Campus',
    description:
      'Step inside the Central Research Library, Science & Robotics Labs, and 2-Acre Sports Grounds with draggable 360° panoramic viewpoints and hotspots.',
    highlightMetric: '3 Interactive Panoramas',
    ctaLabel: 'Launch 360° Tour',
    tone: 'navy',
  },
  gallery: {
    id: 'gallery',
    code: '05',
    title: 'Campus Photo Albums, Video Archive & Toppers',
    eyebrow: 'Campus Life · Student Achievements',
    description:
      'Browse 16 curated photography albums across cultural fests, CBSE academic toppers, educational excursions, and 10 featured campus videos.',
    highlightMetric: '16 Albums · Toppers',
    ctaLabel: 'View Gallery & Toppers',
    tone: 'light',
  },
  academics: {
    id: 'academics',
    code: '06',
    title: 'Academics, CBSE SARAS 7.0 & TC Search',
    eyebrow: 'Affiliation 3530263 · School Code 81489',
    description:
      'Review NEP 2020 senior secondary streams, 9,105 sq. m. campus infrastructure, bell schedules, CBSE Mandatory Disclosure records, and online Transfer Certificate search.',
    highlightMetric: 'SARAS 7.0 & TC Lookup',
    ctaLabel: 'Open Academics & CBSE',
    tone: 'navy',
  },
  faculty: {
    id: 'faculty',
    code: '07',
    title: 'Faculty, Managing Committee, Houses & Stories',
    eyebrow: '60+ Mentors · 16 SMC Members · 4 Student Houses',
    description:
      'Meet veteran department chairs including Mr. Tanzeem Khan (25 yrs) and Mrs. Runa Tabazzum (20 yrs), the 16-member SMC, 4-house student cabinets, and parent stories.',
    highlightMetric: '25 Yrs Faculty Legacy',
    ctaLabel: 'Meet Faculty & Cabinets',
    tone: 'crimson',
  },
  contact: {
    id: 'contact',
    code: '08',
    title: 'Parent Helpline, Query Form & Digital Channels',
    eyebrow: 'Direct Desk · +91 1234567890',
    description:
      'Submit parent inquiries synced directly to the official school Google Sheet, call our dedicated helpline, or message us on WhatsApp, Gmail, and Instagram.',
    highlightMetric: '+91 1234567890 · Sheets Sync',
    ctaLabel: 'Contact & Helpline',
    tone: 'gold',
  },
};

export const DEDICATED_SCHOOL_DIRECTORY: DedicatedPageMeta[] = [
  SCHOOL_PAGE_META.about,
  SCHOOL_PAGE_META.notices,
  SCHOOL_PAGE_META.admissions,
  SCHOOL_PAGE_META['virtual-tour'],
  SCHOOL_PAGE_META.gallery,
  SCHOOL_PAGE_META.academics,
  SCHOOL_PAGE_META.faculty,
  SCHOOL_PAGE_META.contact,
];

export function parseSchoolPageFromPath(pathname: string): SchoolPageId {
  const clean = pathname.replace(/\/+$/, '') || '/';
  const match = (Object.entries(SCHOOL_PAGE_PATHS) as [SchoolPageId, string][]).find(
    ([, path]) => path === clean
  );
  return match ? match[0] : 'home';
}

export const LOGO_WATERMARK_OPACITY_RANGE: readonly number[] = [0.22, 0.28, 0.34, 0.28, 0.22];

export const POP_TRIGGER_SELECTOR = [
  '.ssh-glow-card',
  '.ssh-glow-dark-card',
  '[data-testid^="vision-card-"]',
  '[data-testid^="experience-card-"]',
  '[data-testid^="nav-trigger-"]',
  '[data-testid^="nav-dropdown-"]',
  '[data-testid^="tour-hotspot-"]',
  '[data-testid^="directory-card-"]',
  '[data-pop-hide-logo="true"]',
  'button',
  '[role="tab"]',
].join(', ');

export const POP_OVERLAY_SELECTOR = [
  '[data-testid^="vision-explanation-"]',
  '[data-testid^="experience-explanation-"]',
  '[data-testid^="nav-dropdown-"]',
  '[role="dialog"]',
].join(', ');

export function shouldHideScrollLogo(state: {
  isHoveringPopTarget: boolean;
  hasActiveOverlay: boolean;
}): boolean {
  return Boolean(state.isHoveringPopTarget || state.hasActiveOverlay);
}


