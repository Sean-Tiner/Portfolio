// Import the Project type we just created
import { Project } from '@/types';

// Export an array of your projects
export const projects: Project[] = [
  {
    id: '1',
    title: 'My AdonisJS & Next.js Application',
    description: 'This is my main project that I\'ve been working on for 2+ years. It features user authentication, real-time updates, and a modern UI.',
    technologies: ['AdonisJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    featured: true,
    duration: '2+ years (ongoing)',
    team: 'Solo project'
  },
  {
    id: '2',
    title: 'Docker & Kubernetes Setup',
    description: 'Created a complete containerized deployment pipeline with Docker and Kubernetes for scalable web applications.',
    technologies: ['Docker', 'Kubernetes', 'Git', 'Linux'],
    featured: true,
    duration: '3 months',
    team: 'Solo project'
  },
  {
    id: '3',
    title: 'React Dashboard',
    description: 'A responsive admin dashboard built with React and TypeScript, featuring data visualization and user management.',
    technologies: ['React', 'TypeScript', 'JavaScript'],
    featured: false,
    duration: '2 months',
    team: 'Solo project'
  },
    {
      id: '4',
      title: 'Sports Federation API (Rust)',
      description: 'Production backend for a sports federation and commerce platform: role-based permissions, approval workflows, player transfers, match events and standings, payment webhooks, invoice PDFs and a Redis job queue.',
      technologies: ['Rust', 'Actix-web', 'Diesel', 'PostgreSQL', 'Redis', 'OpenAPI'],
      demo: '/demos',
      featured: true,
      duration: 'Client project (in production)'
    },
    {
      id: '5',
      title: 'Retail Distribution API (Laravel)',
      description: 'Retail and distribution backend with tax-authority e-invoicing integration, JWT auth with refresh tokens, inventory, purchases, sales, stock transfers and queued SMS/email notifications.',
      technologies: ['PHP', 'Laravel', 'JWT', 'Queues', 'REST'],
      demo: '/demos',
      featured: true,
      duration: 'Client project (in development)'
    }
];
