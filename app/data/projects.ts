// Import the Project type we just created
import { Project } from '@/types';

// Export an array of your projects
export const projects: Project[] = [
  {
    id: '1',
    title: 'My AdonisJS & Next.js Application',
    description: 'This is my main project that I\'ve been working on for 2+ years. It features user authentication, real-time updates, and a modern UI.',
    technologies: ['AdonisJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/yourusername/your-project',  // Will do a replacement later to replace with my actual URL
    live: 'https://your-project-demo.com',                   // Will do a replacement later to replace with my actual URL
    image: '/projects/main-project.png',                     // Will add this image later
    featured: true,
    duration: '2+ years (ongoing)',
    team: 'Solo project'
  },
  {
    id: '2',
    title: 'Docker & Kubernetes Setup',
    description: 'Created a complete containerized deployment pipeline with Docker and Kubernetes for scalable web applications.',
    technologies: ['Docker', 'Kubernetes', 'Git', 'Linux'],
    github: 'https://github.com/yourusername/k8s-setup',
    image: '/projects/kubernetes-project.png',
    featured: true,
    duration: '3 months',
    team: 'Solo project'
  },
  {
    id: '3',
    title: 'React Dashboard',
    description: 'A responsive admin dashboard built with React and TypeScript, featuring data visualization and user management.',
    technologies: ['React', 'TypeScript', 'JavaScript'],
    github: 'https://github.com/yourusername/react-dashboard',
    live: 'https://your-dashboard-demo.com',
    image: '/projects/dashboard.png',
    featured: false,
    duration: '2 months',
    team: 'Solo project'
  }
];

// You can easily add more projects to this array later!