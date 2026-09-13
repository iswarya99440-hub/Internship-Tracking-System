export type UserRole = 'STUDENT' | 'SUPERVISOR' | 'COORDINATOR' | 'PARTNER' | 'PARTNER_ORG' | 'ADMIN' | 'ADMIN_HOD';

export type UserStatus = 'ACTIVE' | 'PENDING' | 'INACTIVE' | 'SUSPENDED';

export interface User {
  id: string;
  username: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  avatarUrl?: string;
  phone: string;
  institutionEmailVerified: boolean;
  dateJoined: string;
  lastLogin?: string;
  department?: string;
  organization?: string;
}

export interface StudentProfile {
  id: string;
  userId: string;
  studentId: string;
  program: string; // e.g. "Master of Computer Applications (MCA)"
  yearOfStudy: string; // e.g. "Year 2, Semester 4"
  graduationDate: string;
  skills: string[];
  department: string;
  cgpa?: number;
}

export interface SupervisorProfile {
  id: string;
  userId: string;
  organization: string;
  position: string;
  department?: string;
  assignedInternsCount: number;
}

export interface CoordinatorProfile {
  id: string;
  userId: string;
  department: string;
  facultyId: string;
}

export interface Organization {
  id: string;
  partnerUserId?: string;
  name: string;
  address: string;
  contactEmail: string;
  contactPhone: string;
  industry: string;
  website: string;
  description: string;
  capacity: number;
  activeInternsCount: number;
  status: 'ACTIVE' | 'PENDING' | 'SUSPENDED';
  createdAt: string;
}

export interface InternshipPosition {
  id: string;
  organizationId: string;
  organizationName: string;
  title: string;
  description: string;
  requiredSkills: string[];
  capacity: number;
  availableSlots: number;
  requirements: string[];
  location: string;
  type: 'On-site' | 'Remote' | 'Hybrid';
  stipend: string;
  startDate: string;
  endDate: string;
  isActive: boolean;
  createdAt: string;
}

export type ApplicationStatus = 'PENDING' | 'PARTNER_ACCEPTED' | 'APPROVED' | 'REJECTED';

export interface Application {
  id: string;
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentProgram: string;
  positionId: string;
  positionTitle: string;
  organizationName: string;
  coverLetter: string;
  cvFileName: string;
  status: ApplicationStatus;
  appliedDate: string;
  reviewNotes?: string;
  supervisorId?: string;
}

export interface Placement {
  id: string;
  applicationId: string;
  studentId: string;
  studentName: string;
  positionId: string;
  positionTitle: string;
  organizationName: string;
  supervisorId: string;
  supervisorName: string;
  startDate: string;
  endDate: string;
  confirmed: boolean;
  status: 'Active' | 'Completed' | 'Terminated';
  overallProgressPercentage: number;
}

export type AttendanceStatus = 'PRESENT' | 'ABSENT' | 'LATE' | 'EXCUSED';

export interface AttendanceRecord {
  id: string;
  studentId: string;
  studentName: string;
  supervisorId: string;
  date: string;
  status: AttendanceStatus;
  notes?: string;
  createdAt: string;
}

export interface DocumentItem {
  id: string;
  userId: string;
  fileName: string;
  fileSize: string;
  documentType: 'CV' | 'Cover Letter' | 'Certificate' | 'Internship Agreement' | 'NOC' | 'Other';
  uploadedAt: string;
  status: 'Verified' | 'Under Review' | 'Pending';
}

export type ReportType = 'WEEKLY' | 'MONTHLY' | 'FINAL';
export type ReportStatus = 'SUBMITTED' | 'UNDER_REVIEW' | 'APPROVED' | 'REJECTED' | 'FEEDBACK_AVAILABLE';

export interface ReportItem {
  id: string;
  studentId: string;
  studentName: string;
  type: ReportType;
  title: string;
  weekNumber?: number;
  summary: string;
  fileName: string;
  fileSize?: string;
  status: ReportStatus;
  feedback?: string;
  supervisorApproved: boolean;
  supervisorApprovedAt?: string;
  coordinatorApproved: boolean;
  coordinatorApprovedAt?: string;
  submittedAt: string;
}

export interface EvaluationCriterion {
  id: string;
  name: string;
  description: string;
  maxScore: number;
}

export interface EvaluationRating {
  criterionId: string;
  criterionName: string;
  score: number; // 1 to 5
  comment?: string;
}

export interface Evaluation {
  id: string;
  studentId: string;
  studentName: string;
  supervisorId: string;
  supervisorName: string;
  evaluationType: 'MIDTERM' | 'FINAL';
  overallScore: number; // out of 100 or percentage
  feedback: string;
  ratings: EvaluationRating[];
  createdAt: string;
}

export interface Milestone {
  id: string;
  studentId: string;
  title: string;
  description: string;
  dueDate: string;
  completed: boolean;
  completedAt?: string;
}

export interface ProgressLog {
  id: string;
  studentId: string;
  date: string;
  hoursCompleted: number;
  summary: string;
  supervisorId: string;
  approved: boolean;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'INFO' | 'SUCCESS' | 'WARNING' | 'ALERT';
  isRead: boolean;
  createdAt: string;
  link?: string;
}

export interface MessageItem {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: UserRole;
  receiverId: string;
  receiverName: string;
  subject: string;
  content: string;
  timestamp: string;
  isRead: boolean;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
}

export interface AuditLogItem {
  id: string;
  userId: string;
  userName: string;
  action: string;
  module: string;
  ipAddress: string;
  description: string;
  timestamp: string;
}
