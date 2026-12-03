import type { Skill, SkillGenre } from '../types/portfolio';

export const skillGenres: SkillGenre[] = [
  {
    id: 'frontend',
    name: { vi: 'Frontend Engineering', en: 'Frontend Engineering' },
    tagline: {
      vi: 'Angular 17, React 19, Next.js & hệ sinh thái TypeScript',
      en: 'Angular 17, React 19, Next.js & TypeScript ecosystem',
    },
    cardColor: '#1e4e3d',
  },
  {
    id: 'devops',
    name: { vi: 'DevOps & Cloud Infra', en: 'DevOps & Cloud Infra' },
    tagline: {
      vi: 'Containerization, CI/CD pipelines & cụm Kubernetes HA',
      en: 'Containerization, CI/CD pipelines & HA Kubernetes clusters',
    },
    cardColor: '#243c63',
  },
  {
    id: 'mobile',
    name: { vi: 'Mobile Development', en: 'Mobile Development' },
    tagline: {
      vi: 'Flutter đa nền tảng với Riverpod & Clean Architecture',
      en: 'Cross-platform Flutter with Riverpod & Clean Architecture',
    },
    cardColor: '#5a314c',
  },
  {
    id: 'creative',
    name: { vi: '3D & Motion UI', en: '3D & Motion UI' },
    tagline: {
      vi: 'Đồ họa tương tác Three.js/R3F, GSAP & Framer Motion',
      en: 'Interactive graphics with Three.js/R3F, GSAP & Framer Motion',
    },
    cardColor: '#69471f',
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: 'React 19', genre: 'frontend', level: 'core' },
  { name: 'Angular 17', genre: 'frontend', level: 'core' },
  { name: 'Next.js', genre: 'frontend', level: 'core' },
  { name: 'TypeScript', genre: 'frontend', level: 'core' },
  { name: 'Tailwind CSS', genre: 'frontend', level: 'core' },
  { name: 'React Query', genre: 'frontend', level: 'proficient' },
  { name: 'Zustand', genre: 'frontend', level: 'proficient' },
  { name: 'RxJS', genre: 'frontend', level: 'proficient' },
  { name: 'NzZorro', genre: 'frontend', level: 'proficient', note: { vi: 'Enterprise UI cho Angular', en: 'Enterprise UI for Angular' } },

  // Mobile
  {
    name: 'Flutter',
    genre: 'mobile',
    level: 'core',
    note: { vi: 'Đa nền tảng iOS / Android', en: 'Cross-platform iOS / Android' },
  },
  { name: 'Riverpod', genre: 'mobile', level: 'proficient' },
  { name: 'Clean Architecture', genre: 'mobile', level: 'proficient' },

  // Creative & Animation
  { name: 'Three.js / R3F', genre: 'creative', level: 'proficient' },
  { name: 'Framer Motion', genre: 'creative', level: 'proficient' },
  { name: 'GSAP', genre: 'creative', level: 'proficient' },

  // DevOps & Infrastructure
  { name: 'Docker', genre: 'devops', level: 'core' },
  { name: 'GitLab CI', genre: 'devops', level: 'core' },
  { name: 'GitHub Actions', genre: 'devops', level: 'core' },
  {
    name: 'Kubernetes (K8s / HA)',
    genre: 'devops',
    level: 'proficient',
    note: { vi: 'Triển khai sẵn sàng cao', en: 'High-Availability deployments' },
  },
];
