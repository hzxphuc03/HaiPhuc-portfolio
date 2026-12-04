export type Locale = 'vi' | 'en';

export interface LocalizedString {
  vi: string;
  en: string;
}

export type ProjectCategory = 'fullstack' | 'frontend' | 'mobile' | 'devops' | 'creative';
export type ProjectStatus = 'production' | 'in-progress' | 'open-source' | 'concept';

export interface ProjectTrack {
  id: string;
  number: number;
  title: LocalizedString;
  challenge: LocalizedString;
  solution: LocalizedString;
  category: LocalizedString;
  impact: LocalizedString;
}

export interface Project {
  slug: string;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  category: ProjectCategory;
  role: LocalizedString;
  period: string;
  status: ProjectStatus;
  featured: boolean;
  coverImage?: string;
  accentColor: string;
  techStack: string[];
  links: {
    live?: string;
    github?: string;
    caseStudy?: string;
  };
  tracks: ProjectTrack[];
  screenshots?: {
    src: string;
    alt: LocalizedString;
  }[];
}

export type SideProjectIcon = 'shop' | 'sparkles' | 'upscale' | 'film' | 'globe';

export interface SideProject {
  id: string;
  title: LocalizedString;
  tagline: LocalizedString;
  description: LocalizedString;
  category: LocalizedString;
  href: string;
  accentColor: string;
  icon: SideProjectIcon;
  image?: string;
  badge?: LocalizedString;
}

export type SkillGenreId = 'frontend' | 'mobile' | 'creative' | 'devops';
export type SkillLevel = 'core' | 'proficient' | 'familiar';

export interface SkillGenre {
  id: SkillGenreId;
  name: LocalizedString;
  tagline: LocalizedString;
  cardColor: string;
}

export interface Skill {
  name: string;
  genre: SkillGenreId;
  level: SkillLevel;
  note?: LocalizedString;
}

export interface ExperienceItem {
  id: string;
  company: string;
  department?: LocalizedString;
  role: LocalizedString;
  period: LocalizedString;
  location: LocalizedString;
  current?: boolean;
  summary: LocalizedString;
  highlights: LocalizedString[];
  techStack: string[];
}

export interface ProfileData {
  name: string;
  shortName: string;
  monogram: string;
  role: LocalizedString;
  company: string;
  department: LocalizedString;
  location: LocalizedString;
  yearsOfExperience: LocalizedString;
  bio: LocalizedString;
  avatar?: string;
  email: string;
  cvUrl: {
    vi: string;
    en: string;
  };
  nowPlaying: {
    title: LocalizedString;
    subtitle: LocalizedString;
    statusLabel: LocalizedString;
    focusTrack: LocalizedString;
    availableForWork: boolean;
  };
  socials: {
    github: string;
    linkedin: string;
  };
}
