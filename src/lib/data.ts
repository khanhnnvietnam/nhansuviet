import type { Job, Candidate, User, Interview } from './types';

export const jobs: Job[] = [
  { id: '1', title: 'Kỹ sư Phần mềm (Frontend)', department: 'Công nghệ', location: 'TP. Hồ Chí Minh', type: 'Full-time' },
  { id: '2', title: 'Chuyên viên Nhân sự', department: 'Nhân sự', location: 'Hà Nội', type: 'Full-time' },
  { id: '3', title: 'Thực tập sinh Marketing', department: 'Marketing', location: 'Đà Nẵng', type: 'Internship' },
];

export const users: User[] = [
  { id: '1', name: 'Nguyễn Văn An', email: 'an.nguyen@example.com', role: 'Giám đốc', avatar: '/avatars/01.png' },
  { id: '2', name: 'Trần Thị Bích', email: 'bich.tran@example.com', role: 'Trưởng phòng', avatar: '/avatars/02.png' },
  { id: '3', name: 'Lê Văn Cường', email: 'cuong.le@example.com', role: 'Nhân viên', avatar: '/avatars/03.png' },
  { id: '4', name: 'Phạm Thị Dung', email: 'dung.pham@example.com', role: 'Nhân viên', avatar: '/avatars/04.png' },
  { id: '5', name: 'Hoàng Văn E', email: 'e.hoang@example.com', role: 'Nhân viên', avatar: '/avatars/05.png' },
];

export const candidates: Candidate[] = [
  { id: '1', name: 'Ứng viên A', email: 'candidate.a@email.com', phone: '0123456789', jobId: '1', resumeUrl: '/resumes/sample.pdf', status: 'Chờ duyệt' },
  { id: '2', name: 'Ứng viên B', email: 'candidate.b@email.com', phone: '0987654321', jobId: '1', resumeUrl: '/resumes/sample.pdf', status: 'Đạt' },
  { id: '3', name: 'Ứng viên C', email: 'candidate.c@email.com', phone: '0123123123', jobId: '2', resumeUrl: '/resumes/sample.pdf', status: 'Không đạt' },
];

export const interviews: Interview[] = [
    {
        id: '1',
        candidateId: '2',
        interviewerIds: ['3', '4'],
        scheduledAt: new Date(new Date().setDate(new Date().getDate() + 3)),
    },
];
