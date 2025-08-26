import type { Job, Candidate, User, Interview } from './types';

// Helper function to create username from name
const createUsername = (name: string) => {
  if (!name) return '';
  return name
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/\s+/g, '');
};

const generatePassword = () => {
    return '123456'; // Use a fixed password for demo purposes
}


export const jobs: Job[] = [
  { id: '1', title: 'Kỹ sư Phần mềm (Frontend)', department: 'Công nghệ', location: 'TP. Hồ Chí Minh', type: 'Full-time' },
  { id: '2', title: 'Chuyên viên Nhân sự', department: 'Nhân sự', location: 'Hà Nội', type: 'Full-time' },
  { id: '3', title: 'Thực tập sinh Marketing', department: 'Marketing', location: 'Đà Nẵng', type: 'Internship' },
];

const userNames = [
    'Nguyễn Văn An', 'Trần Thị Bích', 'Lê Văn Cường', 'Phạm Thị Dung', 'Hoàng Văn E'
]

export const users: User[] = [
  { 
    id: '999', 
    name: 'Admin', 
    email: 'admin@company.com', 
    role: 'Admin', 
    avatar: '/avatars/admin.png',
    phone: '0900000000',
    birthDate: '1970-01-01',
    username: 'admin',
    password: 'admin123',
  },
  { 
    id: '1', 
    name: 'Nguyễn Văn An', 
    email: 'an.nguyen@example.com', 
    role: 'Giám đốc', 
    avatar: '/avatars/01.png',
    phone: '0901112221',
    birthDate: '1980-01-15',
    username: createUsername('Nguyễn Văn An'),
    password: generatePassword(),
  },
  { 
    id: '2', 
    name: 'Trần Thị Bích', 
    email: 'bich.tran@example.com', 
    role: 'Trưởng phòng', 
    avatar: '/avatars/02.png',
    phone: '0901112222',
    birthDate: '1985-05-20',
    username: createUsername('Trần Thị Bích'),
    password: generatePassword(),
  },
  { 
    id: '3', 
    name: 'Lê Văn Cường', 
    email: 'cuong.le@example.com', 
    role: 'Interviewer', 
    avatar: '/avatars/03.png',
    phone: '0901112223',
    birthDate: '1992-11-30',
    username: createUsername('Lê Văn Cường'),
    password: generatePassword(),
  },
  { 
    id: '4', 
    name: 'Phạm Thị Dung', 
    email: 'dung.pham@example.com', 
    role: 'Interviewer', 
    avatar: '/avatars/04.png',
    phone: '0901112224',
    birthDate: '1995-07-22',
    username: createUsername('Phạm Thị Dung'),
    password: generatePassword(),
  },
  { 
    id: '5', 
    name: 'Hoàng Văn E', 
    email: 'e.hoang@example.com', 
    role: 'HR', 
    avatar: '/avatars/05.png',
    phone: '0901112225',
    birthDate: '1990-03-10',
    username: createUsername('Hoàng Văn E'),
    password: generatePassword(),
  },
  { 
    id: '6', 
    name: 'Vũ Thị F', 
    email: 'f.vu@example.com', 
    role: 'Nhân viên', 
    avatar: '/avatars/06.png',
    phone: '0901112226',
    birthDate: '1998-08-12',
    username: createUsername('Vũ Thị F'),
    password: generatePassword(),
  },
  { 
    id: '7', 
    name: 'Nguyễn Chí Đan', 
    email: 'dan.nguyen@example.com', 
    role: 'Nhân viên', 
    avatar: '/avatars/07.png',
    phone: '0901112227',
    birthDate: '1999-01-01',
    username: createUsername('Nguyễn Chí Đan'),
    password: generatePassword(),
  }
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
        interviewerIds: ['2', '5'],
        scheduledAt: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString(),
    },
];
