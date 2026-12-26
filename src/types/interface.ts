//מידע כללי על הפרוייקט
export interface ProjectFeature {
  title: string;
  description: string;
}
//דברים הקשורים לפרוייקט
export interface ProjectLinks {
  demoVideo?: string;
  download?: string;
  documentation?: string;
  github?: string;
  liveWebsite?: string;
}
//כול המידע של פרוייקט
export interface Project {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: "personal" | "professional";
  projectType: string;
  year: number;
  shortDescription: string;
  description: string;
  challenge: string;
  solution: string;
  features: ProjectFeature[];
  developmentProcess: string;
  personalContribution: string;
  professionalValue: string;
  technologies: string[];
  skills: string[];
  logo?: string;
  coverImage?: string;
  gallery?: string[];
  links: ProjectLinks;
}
