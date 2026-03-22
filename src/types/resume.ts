export interface WorkExperience {
  id: string;
  company: string;
  role: string;
  date: string;
  responsibilities: string;
}

export interface Education {
  id: string;
  degree: string;
  school: string;
  date: string;
}

export interface ResumeData {
  fullName: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  links: string;
  summary: string;
  skills: string;
  experience: WorkExperience[];
  education: Education[];
}

export const initialResumeState: ResumeData = {
  fullName: '',
  jobTitle: '',
  email: '',
  phone: '',
  location: '',
  links: '',
  summary: '',
  skills: '',
  experience: [],
  education: [],
};
