export interface Enquiry {
  id: string;
  studentName: string;
  studentClass: string;
  board: 'CBSE' | 'ICSE' | 'State Board' | 'Other';
  parentName: string;
  parentPhone: string;
  message: string;
  createdAt: string;
  status: 'Pending' | 'Contacted' | 'Enrolled' | 'Archived';
  preferredTime?: string;
  selectedCourse?: string;
}

export interface StatItem {
  id: string;
  metric: string;
  title: string;
  sub: string;
  iconName: string;
}

export interface WhyUsCard {
  id: string;
  title: string;
  description: string;
  badgeText?: string;
  iconName: string;
}

export interface CbseCard {
  id: string;
  title: string;
  description: string;
  actionItem: string;
  iconName: string;
}

export interface FoundationCard {
  id: string;
  title: string;
  description: string;
  subjects: string[];
  iconName: string;
}

export interface TimelineStep {
  step: string;
  title: string;
  explanation: string;
  practicalInsight: string;
  iconName: string;
}

export interface CourseItem {
  id: string;
  title: string;
  category: 'CBSE' | 'Foundation' | 'Olympiad';
  description: string;
  batchSize: string;
  curriculum: string[];
  schedule: string;
  isPopular?: boolean;
}
