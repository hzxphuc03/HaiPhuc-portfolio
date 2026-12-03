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
  {
    id: 'fsel-five-star-elearning',
    company: 'FSEL (Five-star E-Learning)',
    department: {
      vi: 'Nền tảng Giáo dục & Học tập Trực tuyến',
      en: 'E-Learning & EdTech Platform',
    },
    role: {
      vi: 'Lập trình viên Frontend (Angular)',
      en: 'Frontend Developer (Angular)',
    },
    period: {
      // TODO: Cập nhật mốc thời gian chính xác tại FSEL (VD: "06/2023 – 08/2024")
      vi: 'Trước đó',
      en: 'Previously',
    },
    location: {
      vi: 'Hà Nội, Việt Nam',
      en: 'Hanoi, Vietnam',
    },
    current: false,
    summary: {
      vi: 'Phát triển giao diện web bằng Angular cho nền tảng học tiếng Anh trực tuyến Five-star E-Learning (FSEL).',
      en: 'Developed Angular web interfaces for the Five-star E-Learning (FSEL) online learning platform.',
    },
    highlights: [
      {
        vi: 'Xây dựng và tối ưu các màn hình học tập tương tác bằng Angular, TypeScript và RxJS trên nền tảng FSEL.',
        en: 'Built and optimized interactive learning screens using Angular, TypeScript, and RxJS on the FSEL platform.',
      },
      {
        vi: 'Phối hợp với đội ngũ sản phẩm và backend để tích hợp REST API, chuẩn hóa component dùng chung và cải thiện trải nghiệm đa thiết bị.',
        en: 'Collaborated with product and backend teams to integrate REST APIs, standardize reusable components, and improve responsiveness.',
      },
    ],
    techStack: ['Angular', 'TypeScript', 'RxJS', 'REST API'],
  },
];
