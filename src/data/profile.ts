import type { ProfileData } from '../types/portfolio';

export const profile: ProfileData = {
  name: 'Phạm Hải Phúc',
  shortName: 'Hải Phúc',
  monogram: 'HP',
  role: {
    vi: 'Junior DevOps / Fullstack Developer',
    en: 'Junior DevOps / Fullstack Developer',
  },
  company: 'MobiFone Digital Solutions',
  department: {
    vi: 'Trung tâm Dịch vụ Chuyển đổi số',
    en: 'Digital Transformation Services Center',
  },
  location: {
    vi: 'Hà Nội, Việt Nam',
    en: 'Hanoi, Vietnam',
  },
  yearsOfExperience: {
    vi: '~2 năm kinh nghiệm',
    en: '~2 years of experience',
  },
  bio: {
    vi: 'Chuyên viên phát triển giải pháp tại MobiFone Digital Solutions. Tập trung xây dựng sản phẩm web, ứng dụng di động hiện đại và tự động hóa hạ tầng CI/CD, Kubernetes sẵn sàng cao (HA).',
    en: 'Solution Developer at MobiFone Digital Solutions. Focused on building modern web and mobile applications alongside automated CI/CD pipelines and High-Availability Kubernetes infrastructure.',
  },
  // TODO: Thêm ảnh chân dung tại public/images/avatar.webp rồi mở comment dòng dưới
  // avatar: '/images/avatar.webp',
  email: 'contact@phamhaiphuc.id.vn', // TODO: Cập nhật email chính thức của bạn
  cvUrl: {
    // TODO: Đặt file PDF CV của bạn vào thư mục public/cv/
    vi: '/cv/Pham-Hai-Phuc-CV-VI.pdf',
    en: '/cv/Pham-Hai-Phuc-CV-EN.pdf',
  },
  nowPlaying: {
    title: {
      vi: 'MobiFone Digital Solutions',
      en: 'MobiFone Digital Solutions',
    },
    subtitle: {
      vi: 'Chuyên viên phát triển giải pháp • Chuyển đổi số',
      en: 'Solution Developer • Digital Transformation',
    },
    statusLabel: {
      vi: 'Đang thực hiện',
      en: 'Now Building',
    },
    focusTrack: {
      vi: 'Fullstack Web/Mobile & Triển khai K8s/HA',
      en: 'Fullstack Web/Mobile & K8s/HA Deployment',
    },
    availableForWork: true,
  },
  socials: {
    // TODO: Cập nhật link GitHub & LinkedIn thật của bạn
    github: 'https://github.com/phamhaiphuc',
    linkedin: 'https://linkedin.com/in/phamhaiphuc',
  },
};
