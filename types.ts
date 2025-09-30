
export type ProjectCategory = 'All' | 'Web Dev' | 'Data Science' | 'ML';

export interface Project {
  id: number;
  title: string;
  category: ProjectCategory;
  description: string;
  imageUrl: string;
  previewUrl: string; // GIF
  tags: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface Skill {
  name: string;
  level: number; // Percentage 0-100
  tools: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface Achievement {
  id: number;
  type: 'project' | 'certification';
  title: string;
  issuer?: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  name: string;
  title: string;
  company: string;
  quote: string;
  avatarUrl: string;
}
