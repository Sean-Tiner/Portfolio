export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  github?: string;
  live?: string;
  demo?: string;
  image?: string;
  featured: boolean;
  duration: string;
  team?: string;
}

export interface Skill {
  name: string;
  category: 'frontend' | 'backend' | 'tools' | 'database';
}

export type DemoServiceId = 'league' | 'retail';

export interface DemoBackend {
  id: DemoServiceId;
  name: string;
  summary: string;
  stack: string[];
  highlights: string[];
  video?: string;
}

export interface DemoEndpoint {
  label: string;
  service: DemoServiceId;
  path: string;
  description: string;
}
