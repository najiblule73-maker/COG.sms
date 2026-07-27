import {
  Student,
  Teacher,
  ClassItem,
  SubjectItem,
  GradeScaleItem,
  GradeRecord,
  FeeRecord,
  Announcement,
  TimetableSlot,
  AcademicYear,
  AdminUser,
  ActivityLog,
} from '../types';

export const INITIAL_CLASSES: ClassItem[] = [];

export const INITIAL_SUBJECTS: SubjectItem[] = [];

export const INITIAL_STUDENTS: Student[] = [];

export const INITIAL_TEACHERS: Teacher[] = [];

export const INITIAL_GRADE_SCALE: GradeScaleItem[] = [
  { g: 'D1', min: 90, max: 100, remark: 'Distinction 1', tone: 'green' },
  { g: 'D2', min: 80, max: 89, remark: 'Distinction 2', tone: 'green' },
  { g: 'C3', min: 70, max: 79, remark: 'Credit 3', tone: 'blue' },
  { g: 'C4', min: 65, max: 69, remark: 'Credit 4', tone: 'blue' },
  { g: 'C5', min: 60, max: 64, remark: 'Credit 5', tone: 'blue' },
  { g: 'C6', min: 55, max: 59, remark: 'Credit 6', tone: 'blue' },
  { g: 'P7', min: 45, max: 54, remark: 'Pass 7', tone: 'yellow' },
  { g: 'P8', min: 35, max: 44, remark: 'Pass 8', tone: 'yellow' },
  { g: 'F9', min: 0, max: 34, remark: 'Fail 9', tone: 'red' },
];

export const INITIAL_GRADES: GradeRecord[] = [];

export const INITIAL_FEES: FeeRecord[] = [];

export const INITIAL_ANNOUNCEMENTS: Announcement[] = [];

export const INITIAL_TIMETABLE: TimetableSlot[] = [];

export const INITIAL_ACADEMIC_YEARS: AcademicYear[] = [
  { id: 'ay2026', name: '2026 Academic Year', start: 'Feb 2026', end: 'Dec 2026', current: true, terms: 3, currentTerm: 'Term 2' },
  { id: 'ay2025', name: '2025 Academic Year', start: 'Feb 2025', end: 'Dec 2025', current: false, terms: 3, currentTerm: 'Term 3' },
];

export const INITIAL_ADMINS: AdminUser[] = [
  {
    id: 'adm1',
    username: 'Najib',
    password: 'Najib@123',
    name: 'Najib Lule',
    role: 'Super Admin',
    email: 'najiblule73@gmail.com',
    status: 'active',
    lastLogin: 'Just now',
    phone: '+256 700 123456',
    department: 'Executive Management',
    bio: 'System Administrator',
    avatarColor: 'bg-indigo-600',
    createdBy: 'system',
  },
];

export const INITIAL_ACTIVITY_LOG: ActivityLog[] = [];

export const ATTENDANCE_TREND = [];

export const GENDER_DISTRIBUTION = [];

export const GRADE_ENROLLMENT = [];
