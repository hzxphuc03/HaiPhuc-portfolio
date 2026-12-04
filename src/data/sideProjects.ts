import type { SideProject } from '../types/portfolio';

/**
 * Danh sách Side Projects đang chạy trực tiếp (tham khảo từ LinkTree).
 * Mở trực tiếp trang web sản phẩm trong tab mới.
 */
export const sideProjects: SideProject[] = [
  {
    id: 'hai-phuc-order',
    title: {
      vi: 'Hai Phuc Order',
      en: 'Hai Phuc Order',
    },
    tagline: {
      vi: 'Cửa hàng trực tuyến',
      en: 'Online Storefront',
    },
    description: {
      vi: 'Khám phá cửa hàng Hai Phuc Order — đặt hàng và xem sản phẩm trực tuyến.',
      en: 'Explore the Hai Phuc Order storefront for browsing and placing orders online.',
    },
    category: {
      vi: 'Thương mại',
      en: 'Commerce',
    },
    href: 'https://www.haiphucorder.io.vn/',
    accentColor: '#1f5f46',
    icon: 'shop',
    image: '/images/side-projects/hai-phuc-order.svg',
    badge: {
      vi: 'Live',
      en: 'Live',
    },
  },
  {
    id: 'tarot',
    title: {
      vi: 'Tarot',
      en: 'Tarot',
    },
    tagline: {
      vi: 'Trải nghiệm tương tác',
      en: 'Interactive Experience',
    },
    description: {
      vi: 'Khám phá những thông điệp Tarot dành cho bạn với trải nghiệm rút bài trực tuyến.',
      en: 'Discover personalized Tarot readings and messages through an interactive web experience.',
    },
    category: {
      vi: 'Trải nghiệm',
      en: 'Experience',
    },
    href: 'https://tarot.phamhaiphuc.id.vn/',
    accentColor: '#6d3158',
    icon: 'sparkles',
    image: '/images/side-projects/tarot.svg',
    badge: {
      vi: 'Live',
      en: 'Live',
    },
  },
  {
    id: 'upscale',
    title: {
      vi: 'Upscale',
      en: 'Upscale',
    },
    tagline: {
      vi: 'Nâng cấp chất lượng ảnh',
      en: 'Image Upscaling Tool',
    },
    description: {
      vi: 'Công cụ web hỗ trợ phóng to và nâng cao độ sắc nét hình ảnh nhanh chóng.',
      en: 'Web utility for enhancing image clarity and upscaling resolution effortlessly.',
    },
    category: {
      vi: 'Công cụ',
      en: 'Utility',
    },
    href: 'https://upscale.phamhaiphuc.id.vn/',
    accentColor: '#1e5f74',
    icon: 'upscale',
    image: '/images/side-projects/upscale.svg',
    badge: {
      vi: 'Live',
      en: 'Live',
    },
  },
  {
    id: 'web-phim',
    title: {
      vi: 'Web Phim',
      en: 'Web Phim',
    },
    tagline: {
      vi: 'Xem phim trực tuyến',
      en: 'Movie Streaming App',
    },
    description: {
      vi: 'Xem phim online mượt mà với kho nội dung được cập nhật mới mỗi ngày.',
      en: 'Watch movies online with a catalog refreshed daily and a smooth viewing interface.',
    },
    category: {
      vi: 'Giải trí',
      en: 'Entertainment',
    },
    href: 'https://phim.phamhaiphuc.id.vn/',
    accentColor: '#4c3575',
    icon: 'film',
    image: '/images/side-projects/web-phim.svg',
    badge: {
      vi: 'Live',
      en: 'Live',
    },
  },
];
