export type Job = {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Internship';
};

export type CandidateStatus = 'Chờ duyệt' | 'Đạt' | 'Không đạt' | 'Đã phỏng vấn' | 'Đã tuyển dụng';

export type Candidate = {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobId: string;
  resumeUrl: string;
  status: CandidateStatus;
};

export type Interview = {
  id: string;
  candidateId: string;
  interviewerIds: string[];
  scheduledAt: string; // Storing as ISO string
  feedback?: {
    professionalSkills: string;
    softSkills: string;
    result: 'Đạt' | 'Không đạt';
  };
};

export type UserRole = 'Admin' | 'Giám đốc' | 'Trưởng phòng' | 'Nhân viên' | 'Interviewer' | 'HR';

export type User = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  phone: string;
  birthDate: string; // Using string for simplicity, can be Date object
  username: string;
  password?: string; // Should be handled securely
};
