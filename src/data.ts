import { WhyUsCard, StatItem, CbseCard, FoundationCard, TimelineStep, CourseItem } from './types';

export const TUITION_CONTACT = {
  phone: '+91 70216 58799',
  whatsapp: '+91 70216 58799',
  address: 'Om sarweshwar Apt, Plot no 209, near Karan momos, Shiv Ganga Nagar, Ambernath, Maharashtra 421501',
  timings: 'Monday - Saturday: 3:00 PM - 8:30 PM | Sunday: Closed',
  email: 'shivamandani88@gmail.com',
  mapsLink: 'https://maps.google.com/?q=Om+sarweshwar+Apt,+Plot+no+209,+near+Karan+momos,+Shiv+Ganga+Nagar,+Ambernath,+Maharashtra+421501'
};

export const STATS_DATA: StatItem[] = [
  {
    id: 'st-1',
    metric: '20 Max',
    title: 'Students Per Batch',
    sub: 'Strict ceiling to keep focus intense',
    iconName: 'Users2'
  },
  {
    id: 'st-2',
    metric: '1-to-1',
    title: 'Personal Attention',
    sub: 'Catering to individual pace of learning',
    iconName: 'ChevronUp'
  },
  {
    id: 'st-3',
    metric: 'NCERT+',
    title: 'NCERT First Approach',
    sub: 'Concrete fundamentals before complex problems',
    iconName: 'BookOpen'
  },
  {
    id: 'st-4',
    metric: 'JEE/NEET',
    title: 'Early Preparatory Focus',
    sub: 'Foundations for future national competition',
    iconName: 'Compass'
  }
];

export const WHY_US_DATA: WhyUsCard[] = [
  {
    id: 'why-1',
    title: 'Small Batch Size',
    description: 'Only 20 students in one batch, ensuring every single student receives proactive instruction and proper guidance.',
    badgeText: 'Strict Limit',
    iconName: 'Percent'
  },
  {
    id: 'why-2',
    title: 'Less Quantity, More Quality',
    description: 'We believe highly focused teaching in small modules is exponentially more effective than crowded, loud commercial centers.',
    badgeText: 'Our Philosophy',
    iconName: 'Sparkles'
  },
  {
    id: 'why-3',
    title: 'Personal Attention',
    description: 'Every student receives direct assistance based on their individual learning pace and comprehension challenges.',
    badgeText: 'Custom Pace',
    iconName: 'HeartHandshake'
  },
  {
    id: 'why-4',
    title: 'Practical-Based Education',
    description: 'Complex math and science concepts are connected carefully with concrete real-life examples to encourage intuitive understanding.',
    badgeText: 'Engaged Learning',
    iconName: 'Lightbulb'
  },
  {
    id: 'why-5',
    title: 'Confidence Building',
    description: 'We specialize in rebuilding confidence for students currently struggling with marks, restoring interest and removing exam anxiety.',
    badgeText: 'Growth Focus',
    iconName: 'TrendingUp'
  },
  {
    id: 'why-6',
    title: 'Repeated Practice',
    description: 'Step-by-step custom revisions and repeated test sheets to drill complex calculations, strengthening accuracy on critical chapters.',
    badgeText: 'Core Practice',
    iconName: 'RotateCcw'
  },
  {
    id: 'why-7',
    title: 'Less Homework, Less pressure',
    description: 'Balanced, highly impact-focused assignments that build mental mastery without inflicting unnecessary, toxic academic stress.',
    badgeText: 'Healthy Mindset',
    iconName: 'Smile'
  }
];

export const CBSE_DEPT_DATA: CbseCard[] = [
  {
    id: 'cbse-1',
    title: 'Strictly NCERT First',
    description: 'We guarantee that students master textbooks page-by-page before moving to advanced guides, securing maximum marks in school finals.',
    actionItem: 'Deep textbook mastery',
    iconName: 'BookMarked'
  },
  {
    id: 'cbse-2',
    title: 'Daily NCERT Reading',
    description: 'Every single class demands reading 5 pages. Students write down key concepts and demonstrate understanding of definitions to peers.',
    actionItem: '5 Pages per session + peer summary',
    iconName: 'FileText'
  },
  {
    id: 'cbse-3',
    title: 'Weekly Mathematics Practice',
    description: 'Students solve 50 board-style mathematics questions directly extracted from previous decade examinations for absolute calculation speed.',
    actionItem: '50 PYQs solved per week',
    iconName: 'Calculator'
  },
  {
    id: 'cbse-4',
    title: 'Concept-Based Test Series',
    description: 'Structured benchmark examinations prepared in complete alignment with the official National Education Policy (NEP) 2020 layout.',
    actionItem: 'NEP 2020 style evaluation',
    iconName: 'ClipboardCheck'
  }
];

export const FOUNDATION_DATA: FoundationCard[] = [
  {
    id: 'fnd-1',
    title: 'Future-Ready Learning',
    description: 'Enables students to develop early logical reasoning, analytical skills, and structural thinking required for senior-level STEM mastery.',
    subjects: ['Critical Reasoning', 'Advanced Math', 'Scientific Inquiry'],
    iconName: 'GraduationCap'
  },
  {
    id: 'fnd-2',
    title: 'JEE Foundation',
    description: 'Early analytical foundation for Joint Entrance Exam aspirants. Focus is placed on conceptual mechanics, physics formulations, and advanced algebra.',
    subjects: ['Analytical Algebra', 'Vectored Physics', 'Core stoichiometry'],
    iconName: 'Rocket'
  },
  {
    id: 'fnd-3',
    title: 'NEET Foundation',
    description: 'Deep interest cultivation in cellular concepts, human anatomy, logic diagrams, and chemical formulas needed for future prestigious medical seats.',
    subjects: ['Functional Biology', 'Organics Catalyst', 'System Physics'],
    iconName: 'Activity'
  },
  {
    id: 'fnd-4',
    title: 'Olympiad Preparation',
    description: 'Elite training structure targeting International Science Olympiad (ISO) and National Science Olympiad (NSO) challenges.',
    subjects: ['Advanced NSO Modules', 'Mental Math Series', 'Problem-Solving Hacks'],
    iconName: 'Award'
  }
];

export const TIMELINE_STEPS: TimelineStep[] = [
  {
    step: '01',
    title: 'Understand the Student',
    explanation: 'We conduct a warm, pressure-free individual diagnostic evaluation to identify learning styles, academic gaps, and specific confidence obstacles.',
    practicalInsight: 'No scoring comparison — peer-free personalized entry point.',
    iconName: 'UserSearch'
  },
  {
    step: '02',
    title: 'Build the Concept',
    explanation: 'We teach topics slowly with practical demonstrations, visualization boards, and interactive worksheets so the concept sticks for life.',
    practicalInsight: 'Real-life applications over blind memorization.',
    iconName: 'Wrench'
  },
  {
    step: '03',
    title: 'Practice Multiple Times',
    explanation: 'Students solve micro-worksheets in class under personal verification. We review individual mistakes immediately to avoid reinforcement of bad habits.',
    practicalInsight: 'Supervised writing over passive screen listening.',
    iconName: 'Layers'
  },
  {
    step: '04',
    title: 'Test & Improve',
    explanation: 'Regular milestone evaluations that test pure understanding of core logic rather than memorized text, providing parents with direct, constructive feedback.',
    practicalInsight: 'Constructive review focusing on conceptual correction.',
    iconName: 'TrendingUp animate-pulse'
  },
  {
    step: '05',
    title: 'Build Confidence',
    explanation: 'With steady progress, regular incremental wins, and small batches, the students stop fearing studying and start trusting their own logical abilities.',
    practicalInsight: 'Empowered minds ready to approach any academic hurdle.',
    iconName: 'ShieldCheck'
  }
];

export const COURSES_DATA: CourseItem[] = [
  {
    id: 'course-cbse',
    title: 'CBSE Tutoring (Grades 6-10)',
    category: 'CBSE',
    description: 'Comprehensive NCERT-focused guidance covering Mathematics, Chemistry, Physics, and Biology. Integrates regular assessments and real-time query support.',
    batchSize: 'Max 20 Students (Only 3 seats remaining)',
    curriculum: ['Page-by-page NCERT readings', 'Weekly 50-question board practice tests', 'Board examination PYQ drills', 'Interactive concept presentations'],
    schedule: 'Mon, Wed, Fri | 4:30 PM - 6:30 PM',
    isPopular: true
  },
  {
    id: 'course-jee',
    title: 'JEE Early Foundation (Grades 8-10)',
    category: 'Foundation',
    description: 'Dynamic math & science curriculum introducing core physics concepts, calculus bases, and critical thinking questions required for future JEE prep.',
    batchSize: 'Max 20 Students (Limited batch space)',
    curriculum: ['Analytical geometry & algebra', 'Core Newtonian mechanics', 'Structural organic fundamentals', 'Mock competitive aptitude questions'],
    schedule: 'Tue, Thu, Sat | 3:30 PM - 5:30 PM',
    isPopular: false
  },
  {
    id: 'course-neet',
    title: 'NEET Early Foundation (Grades 8-10)',
    category: 'Foundation',
    description: 'Rich science orientation specializing in biology systems, anatomy concepts, critical reaction calculations, and conceptual organic chemistry.',
    batchSize: 'Max 20 Students (Now enrolling)',
    curriculum: ['Anatomical cellular workflows', 'Basic stoichiometry & mechanics', 'Conceptual logic diagrams', 'Interactive physiological model maps'],
    schedule: 'Tue, Thu, Sat | 5:30 PM - 7:30 PM',
    isPopular: false
  },
  {
    id: 'course-olympiad',
    title: 'Olympiad & Talent Exams (Grades 6-9)',
    category: 'Olympiad',
    description: 'High-IQ training logic targeted towards competitive success in ISO (Science), IMO (Mathematics), and NSO exams.',
    batchSize: 'Max 20 Students (By selective admission)',
    curriculum: ['Advanced logical syllogisms', 'Lateral calculation shortcuts', 'Multi-level mathematical equations', 'Challenging mental fitness labs'],
    schedule: 'Saturday & Sunday Specialty Slots',
    isPopular: false
  }
];
