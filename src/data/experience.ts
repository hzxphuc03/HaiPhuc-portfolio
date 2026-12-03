import type { ExperienceItem } from '../types/portfolio';

export const experiences: ExperienceItem[] = [
  {
    id: 'mobifone-digital-solutions',
    company: 'MobiFone Digital Solutions',
    department: {
      vi: 'Trung tâm Dịch vụ Chuyển đổi số',
      en: 'Digital Transformation Services Center',
    },
    role: {
      vi: 'Chuyên viên phát triển giải pháp',
      en: 'Solution Developer (Fullstack & DevOps)',
    },
    period: {
      vi: 'Hiện tại • ~2 năm kinh nghiệm',
      en: 'Present • ~2 years experience',
    },
    location: {
      vi: 'Hà Nội, Việt Nam',
      en: 'Hanoi, Vietnam',
    },
    current: true,
    summary: {
      vi: 'Tham gia phát triển toàn diện các sản phẩm chuyển đổi số từ giao diện Web/Mobile đến tự động hóa quy trình triển khai và vận hành hạ tầng container sẵn sàng cao.',
      en: 'Building end-to-end digital transformation solutions spanning Web/Mobile frontends, CI/CD release automation, and High-Availability containerized infrastructure.',
    },
    highlights: [
      {
        vi: 'Phát triển các phân hệ Web doanh nghiệp với Angular 17 (RxJS, NzZorro) và React 19 / Next.js / TypeScript.',
        en: 'Developed enterprise web applications using Angular 17 (RxJS, NzZorro) and React 19 / Next.js / TypeScript.',
      },
      {
        vi: 'Xây dựng ứng dụng di động Flutter áp dụng Riverpod và Clean Architecture đảm bảo khả năng mở rộng và bảo trì.',
        en: 'Engineered cross-platform Flutter apps following Riverpod state management and Clean Architecture.',
      },
      {
        vi: 'Đóng gói ứng dụng với Docker, thiết lập luồng CI/CD tự động trên GitLab CI & GitHub Actions và tham gia triển khai cụm Kubernetes (K8s/HA).',
        en: 'Containerized services with Docker, configured automated GitLab CI & GitHub Actions pipelines, and deployed High-Availability Kubernetes workloads.',
      },
      {
        vi: 'Tạo trải nghiệm tương tác trực quan với Tailwind CSS, Framer Motion, GSAP và Three.js/R3F.',
        en: 'Crafted interactive visual experiences using Tailwind CSS, Framer Motion, GSAP, and Three.js/R3F.',
      },
    ],
    techStack: [
      'Angular 17',
      'React 19',
      'Next.js',
      'TypeScript',
      'Flutter',
      'Docker',
      'GitLab CI',
      'GitHub Actions',
      'K8s / HA',
    ],
  },
  // TODO: Bạn có thể thêm các mốc kinh nghiệm / học vấn trước đó ngay bên dưới
];
