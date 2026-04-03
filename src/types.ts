export interface Profile {
  id: number;
  name: string;
  role: string;
  description: string;
  bio: string;
  email: string;
  github: string;
  linkedin?: string;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  period: string;
  description: string;
}

export interface Skill {
  id: number;
  name: string;
  category: string;
  level: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  link: string;
  image: string;
}
