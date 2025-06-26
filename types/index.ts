// Project object 
export interface Project {
  id: string;                    
  title: string;                 
  description: string;           
  technologies: string[];        
  github?: string;               
  live?: string;                 
  image: string;                 
  featured: boolean;             
  duration: string;              
  team?: string;                 
}

// This defines what a Skill object should look like
export interface Skill {
  name: string;                                              
  category: 'frontend' | 'backend' | 'tools' | 'database'; 
}