import type { Project } from '../types/portfolio';

/**
 * Danh sách dự án mẫu (Placeholder).
 * Giao diện ở Sidebar, Trang chủ, Trang Dự án và Thanh Now Playing
 * sẽ tự động cập nhật theo đúng số lượng phần tử trong mảng này.
 *
 * TODO: Thay thế 3 dự án mẫu bên dưới bằng dự án thật của bạn.
 * - Thêm coverImage: '/images/projects/ten-anh.webp' khi có ảnh bìa (tỉ lệ 1:1).
 * - Nếu chưa có coverImage, hệ thống sẽ tự dựng bìa tối giản từ accentColor.
 */
export const projects: Project[] = [
  {
    slug: 'enterprise-digital-ops',
    title: {
      vi: 'Nền tảng Vận hành Số Doanh nghiệp',
      en: 'Enterprise Digital Ops Platform',
    },
    subtitle: {
      vi: 'Hệ thống quản trị chuyển đổi số triển khai đa cụm K8s/HA',
      en: 'Enterprise transformation portal deployed on HA Kubernetes',
    },
    description: {
      vi: '[Dự án mẫu #1 — Thay bằng mô tả thật] Hệ thống quản trị nghiệp vụ tập trung cho doanh nghiệp với giao diện tối ưu thao tác dữ liệu lớn, phân quyền nhiều cấp và quy trình CI/CD tự động hóa hoàn toàn.',
      en: '[Placeholder #1 — Replace with real details] Centralized enterprise operations platform engineered for data-dense workflows, multi-tier RBAC, and zero-downtime automated CI/CD.',
    },
    category: 'devops',
    role: {
      vi: 'Fullstack & DevOps Developer',
      en: 'Fullstack & DevOps Developer',
    },
    period: '2025',
    status: 'production',
    featured: true,
    accentColor: '#1f5f46',
    techStack: ['Angular 17', 'TypeScript', 'RxJS', 'NzZorro', 'Docker', 'GitLab CI', 'Kubernetes (HA)'],
    links: {
      // TODO: Cập nhật link live / github thật hoặc xóa nếu là dự án nội bộ
      live: 'https://portfolio.phamhaiphuc.id.vn',
      github: 'https://github.com/phamhaiphuc',
    },
    tracks: [
      {
        id: 'ops-1',
        number: 1,
        title: {
          vi: 'Triển khai cụm Kubernetes High-Availability (HA)',
          en: 'High-Availability Kubernetes Cluster Deployment',
        },
        challenge: {
          vi: 'Đảm bảo dịch vụ không gián đoạn khi cập nhật phiên bản mới hoặc xảy ra lỗi node trong giờ cao điểm.',
          en: 'Maintaining service availability during rolling releases and unexpected node failures under peak traffic.',
        },
        solution: {
          vi: 'Thiết kế multi-replica Deployment, PodDisruptionBudget, liveness/readiness probes và cấu hình ingress cân bằng tải.',
          en: 'Architected multi-replica Deployments, PodDisruptionBudgets, health probes, and load-balanced ingress routing.',
        },
        category: { vi: 'Hạ tầng K8s', en: 'K8s Infra' },
        impact: { vi: 'Zero-downtime', en: 'Zero-downtime' },
      },
      {
        id: 'ops-2',
        number: 2,
        title: {
          vi: 'Tự động hóa pipeline build & deploy với GitLab CI',
          en: 'Automated GitLab CI Build & Release Pipeline',
        },
        challenge: {
          vi: 'Quy trình build thủ công tốn thời gian, dễ lệch cấu hình giữa môi trường staging và production.',
          en: 'Manual builds were slow and prone to configuration drift across staging and production.',
        },
        solution: {
          vi: 'Xây dựng multi-stage Dockerfile nhẹ, cache dependency và pipeline lint → test → scan → deploy tự động theo tag.',
          en: 'Built lightweight multi-stage Dockerfiles with cached layers and automated lint → test → scan → deploy stages.',
        },
        category: { vi: 'CI/CD', en: 'CI/CD' },
        impact: { vi: '-65% deploy time', en: '-65% deploy time' },
      },
      {
        id: 'ops-3',
        number: 3,
        title: {
          vi: 'Xử lý luồng dữ liệu phức tạp với Angular 17 & RxJS',
          en: 'Reactive Data Workflows with Angular 17 & RxJS',
        },
        challenge: {
          vi: 'Nhiều bảng dữ liệu lọc chéo nhau gây gọi API lặp và giật giao diện trên máy cấu hình trung bình.',
          en: 'Cross-filtered enterprise tables triggered redundant API calls and sluggish UI rendering.',
        },
        solution: {
          vi: 'Kết hợp RxJS switchMap/debounceTime, chiến lược OnPush và bộ component NzZorro tối ưu hóa phân trang.',
          en: 'Applied RxJS switchMap/debounceTime, OnPush change detection, and paginated NzZorro data tables.',
        },
        category: { vi: 'Frontend', en: 'Frontend' },
        impact: { vi: 'Mượt 60fps', en: 'Smooth 60fps' },
      },
      {
        id: 'ops-4',
        number: 4,
        title: {
          vi: 'Chuẩn hóa cấu hình đa môi trường & bảo mật secrets',
          en: 'Multi-Environment Config & Secrets Hardening',
        },
        challenge: {
          vi: 'Quản lý biến môi trường và chứng chỉ kết nối riêng biệt cho nhiều khách hàng doanh nghiệp.',
          en: 'Managing isolated environment configs and service credentials across enterprise tenants.',
        },
        solution: {
          vi: 'Tách biệt ConfigMap/Secret theo namespace kết hợp biến bảo vệ trên GitLab CI/CD.',
          en: 'Separated namespace-scoped ConfigMaps and Secrets backed by protected GitLab CI variables.',
        },
        category: { vi: 'Security', en: 'Security' },
        impact: { vi: 'Chuẩn hóa 100%', en: '100% Standardized' },
      },
    ],
  },
  {
    slug: 'field-service-mobile',
    title: {
      vi: 'Ứng dụng Di động Hiện trường',
      en: 'Field Service Mobile Suite',
    },
    subtitle: {
      vi: 'Ứng dụng Flutter kiến trúc Clean Architecture & Riverpod',
      en: 'Cross-platform Flutter app with Clean Architecture & Riverpod',
    },
    description: {
      vi: '[Dự án mẫu #2 — Thay bằng mô tả thật] Ứng dụng hỗ trợ nhân sự tác nghiệp hiện trường: cập nhật tiến độ thời gian thực, lưu tạm khi mất mạng và đồng bộ tự động khi có kết nối.',
      en: '[Placeholder #2 — Replace with real details] Mobile suite enabling field teams to log real-time updates, work offline reliably, and sync seamlessly when back online.',
    },
    category: 'mobile',
    role: {
      vi: 'Mobile & Fullstack Developer',
      en: 'Mobile & Fullstack Developer',
    },
    period: '2024 – 2025',
    status: 'production',
    featured: true,
    accentColor: '#254b7c',
    techStack: ['Flutter', 'Riverpod', 'Clean Architecture', 'GitHub Actions', 'REST API'],
    links: {
      github: 'https://github.com/phamhaiphuc',
    },
    tracks: [
      {
        id: 'mob-1',
        number: 1,
        title: {
          vi: 'Kiến trúc Clean Architecture kết hợp Riverpod',
          en: 'Scalable Clean Architecture with Riverpod',
        },
        challenge: {
          vi: 'Codebase mở rộng nhanh dễ lẫn logic nghiệp vụ vào widget UI, gây khó viết test và bảo trì.',
          en: 'Rapidly growing screens risked coupling business rules directly into UI widgets.',
        },
        solution: {
          vi: 'Tách rõ 3 tầng Data / Domain / Presentation, quản lý dependency và async state thống nhất bằng Riverpod.',
          en: 'Enforced strict Data / Domain / Presentation boundaries with predictable Riverpod async providers.',
        },
        category: { vi: 'Architecture', en: 'Architecture' },
        impact: { vi: 'Dễ mở rộng', en: 'Modular' },
      },
      {
        id: 'mob-2',
        number: 2,
        title: {
          vi: 'Hàng đợi đồng bộ dữ liệu khi mạng không ổn định',
          en: 'Resilient Offline Sync Queue',
        },
        challenge: {
          vi: 'Nhân sự thao tác tại khu vực sóng yếu dễ mất biểu mẫu đang nhập dở.',
          en: 'Field staff in low-connectivity areas risked losing unsent inspection reports.',
        },
        solution: {
          vi: 'Lưu bản nháp cục bộ kèm cơ chế retry theo thứ tự và nhận diện trạng thái mạng tự động.',
          en: 'Implemented local draft persistence with ordered retry queues and connectivity listeners.',
        },
        category: { vi: 'Offline-first', en: 'Offline-first' },
        impact: { vi: '0% mất dữ liệu', en: '0% data loss' },
      },
      {
        id: 'mob-3',
        number: 3,
        title: {
          vi: 'Tự động hóa build APK/IPA trên GitHub Actions',
          en: 'Automated Mobile Builds via GitHub Actions',
        },
        challenge: {
          vi: 'Đóng gói bản test thủ công cho QA mất nhiều công đoạn ký số và tải lên.',
          en: 'Manual QA release packaging slowed down testing cycles.',
        },
        solution: {
          vi: 'Thiết lập workflow GitHub Actions tự động analyze, test và xuất artifact bản dựng khi merge nhánh.',
          en: 'Configured GitHub Actions workflows for automated analyze, test, and signed build artifacts.',
        },
        category: { vi: 'DevOps', en: 'DevOps' },
        impact: { vi: 'Auto CI', en: 'Auto CI' },
      },
    ],
  },
  {
    slug: 'interactive-3d-web-lab',
    title: {
      vi: 'Không gian Trải nghiệm Web 3D',
      en: 'Interactive 3D Web Showcase',
    },
    subtitle: {
      vi: 'Trải nghiệm tương tác React 19, Next.js & Three.js / R3F',
      en: 'Interactive 3D web experience built with React 19, Next.js & R3F',
    },
    description: {
      vi: '[Dự án mẫu #3 — Thay bằng mô tả thật] Ứng dụng web kết hợp đồ họa 3D thời gian thực bằng React Three Fiber và chuyển động mượt mà bằng Framer Motion / GSAP, giữ điểm hiệu năng tối ưu trên cả mobile.',
      en: '[Placeholder #3 — Replace with real details] Real-time 3D web showcase combining React Three Fiber with fluid Framer Motion / GSAP choreography while maintaining responsive mobile performance.',
    },
    category: 'creative',
    role: {
      vi: 'Frontend / Creative Developer',
      en: 'Frontend / Creative Developer',
    },
    period: '2025',
    status: 'open-source',
    featured: true,
    accentColor: '#6d3158',
    techStack: ['React 19', 'Next.js', 'Three.js / R3F', 'Tailwind CSS', 'React Query', 'Zustand', 'Framer Motion'],
    links: {
      live: 'https://portfolio.phamhaiphuc.id.vn',
      github: 'https://github.com/phamhaiphuc',
    },
    tracks: [
      {
        id: '3d-1',
        number: 1,
        title: {
          vi: 'Tối ưu khung hình WebGL với React Three Fiber',
          en: 'WebGL Frame-Rate Optimization in R3F',
        },
        challenge: {
          vi: 'Cảnh 3D có nhiều mesh và ánh sáng động dễ tụt FPS trên thiết bị di động.',
          en: 'Complex 3D scenes with dynamic lighting caused frame drops on mid-range mobile devices.',
        },
        solution: {
          vi: 'Áp dụng instancing, giới hạn DPR động theo thiết bị và lazy-load tài nguyên 3D với Suspense.',
          en: 'Applied geometry instancing, adaptive device DPR caps, and Suspense-based asset streaming.',
        },
        category: { vi: '3D / WebGL', en: '3D / WebGL' },
        impact: { vi: '60 FPS', en: '60 FPS' },
      },
      {
        id: '3d-2',
        number: 2,
        title: {
          vi: 'Đồng bộ trạng thái cảnh 3D & UI với Zustand',
          en: 'Decoupled 3D & UI State with Zustand',
        },
        challenge: {
          vi: 'Cập nhật state camera/hover liên tục qua React Context gây re-render toàn bộ cây DOM.',
          en: 'High-frequency hover/camera updates via Context caused unnecessary React re-renders.',
        },
        solution: {
          vi: 'Dùng Zustand selector gọn nhẹ và subscribe trực tiếp trong useFrame cho các thuộc tính cần tốc độ cao.',
          en: 'Used fine-grained Zustand selectors and transient subscriptions inside useFrame.',
        },
        category: { vi: 'State', en: 'State' },
        impact: { vi: 'Zero jank', en: 'Zero jank' },
      },
      {
        id: '3d-3',
        number: 3,
        title: {
          vi: 'Tương thích prefers-reduced-motion & SEO',
          en: 'Reduced-Motion Accessibility & SEO',
        },
        challenge: {
          vi: 'Đảm bảo người dùng nhạy cảm với chuyển động vẫn trải nghiệm trọn vẹn và bot tìm kiếm đọc được nội dung.',
          en: 'Ensuring motion-sensitive users have a comfortable experience while keeping content crawlable.',
        },
        solution: {
          vi: 'Cung cấp fallback tĩnh gọn nhẹ khi bật reduced-motion và tách nội dung semantic HTML độc lập khỏi canvas.',
          en: 'Provided static fallback views for reduced-motion and kept semantic HTML content separate from canvas.',
        },
        category: { vi: 'A11y & SEO', en: 'A11y & SEO' },
        impact: { vi: 'Lighthouse 95+', en: 'Lighthouse 95+' },
      },
    ],
  },
];
