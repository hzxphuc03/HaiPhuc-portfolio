import type { Locale, ProjectCategory, ProjectStatus, SkillLevel } from '../types/portfolio';

export const uiText = {
  nav: {
    home: { vi: 'Trang chủ', en: 'Home' },
    projects: { vi: 'Dự án', en: 'Projects' },
    skills: { vi: 'Kỹ năng', en: 'Skills' },
    experience: { vi: 'Kinh nghiệm', en: 'Experience' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
    skipToContent: { vi: 'Bỏ qua đến nội dung chính', en: 'Skip to main content' },
    menuOpen: { vi: 'Mở menu điều hướng', en: 'Open navigation menu' },
    menuClose: { vi: 'Đóng menu điều hướng', en: 'Close navigation menu' },
  },
  theme: {
    dark: { vi: 'Dark', en: 'Dark' },
    light: { vi: 'Light', en: 'Light' },
    toggleLabel: { vi: 'Chuyển giao diện sáng / tối', en: 'Toggle color theme' },
  },
  actions: {
    viewProjects: { vi: 'Xem dự án', en: 'Explore projects' },
    downloadCv: { vi: 'Tải CV', en: 'Download CV' },
    contactMe: { vi: 'Liên hệ ngay', en: 'Get in touch' },
    viewAll: { vi: 'Xem tất cả', en: 'View all' },
    liveDemo: { vi: 'Xem trực tiếp', en: 'Live demo' },
    sourceCode: { vi: 'Mã nguồn', en: 'Source code' },
    backToProjects: { vi: 'Danh sách dự án', en: 'All projects' },
    copyEmail: { vi: 'Sao chép email', en: 'Copy email' },
    copied: { vi: 'Đã sao chép', en: 'Copied' },
    sendMessage: { vi: 'Gửi tin nhắn', en: 'Send message' },
    sending: { vi: 'Đang gửi...', en: 'Sending...' },
    resetFilters: { vi: 'Xóa bộ lọc', en: 'Reset filters' },
    openProject: { vi: 'Xem hồ sơ dự án', en: 'Explore project' },
    visitSite: { vi: 'Mở trang web', en: 'Visit live app' },
    scrollExplore: { vi: 'Khám phá hồ sơ', en: 'Explore portfolio' },
  },
  home: {
    availableBadge: { vi: 'Sẵn sàng trao đổi & kết nối', en: 'Open to opportunities' },
    quickPicksTitle: { vi: 'Dự án tiêu biểu', en: 'Featured Systems' },
    quickPicksSubtitle: {
      vi: 'Các hệ thống web, di động và hạ tầng vận hành tiêu biểu kèm phân tích bài toán kỹ thuật.',
      en: 'Selected web, mobile, and infrastructure systems with architectural challenge breakdowns.',
    },
    topGenresTitle: { vi: 'Công nghệ cốt lõi', en: 'Core Tech Stack' },
    topGenresSubtitle: {
      vi: 'Kéo thả trên máy tính hoặc chọn từng lĩnh vực để xem chi tiết năng lực kỹ thuật.',
      en: 'Drag tiles on desktop or select any domain to inspect the full technical stack.',
    },
    dragHint: { vi: 'KÉO THẢ // ĐÀN HỒI', en: 'DRAG // ELASTIC' },
    latestRoleTitle: { vi: 'Vị trí hiện tại', en: 'Current Role' },
    seeTimeline: { vi: 'Xem toàn bộ hành trình', en: 'Full timeline' },
    finaleTitle: {
      vi: 'Cùng xây dựng điều gì đó thật khác biệt.',
      en: "Let's build something together.",
    },
    finaleCopy: {
      vi: 'Luôn sẵn sàng cho cơ hội Fullstack / DevOps, tối ưu hạ tầng K8s/HA hoặc hợp tác sản phẩm web/mobile.',
      en: 'Available for Fullstack & DevOps collaborations, K8s/HA architecture, and creative web/mobile builds.',
    },
  },
  projects: {
    eyebrow: { vi: '01 // DANH MỤC DỰ ÁN', en: '01 // PROJECT INDEX' },
    title: { vi: 'Danh mục dự án', en: 'Selected Systems' },
    subtitle: {
      vi: 'Tổng hợp các hệ thống doanh nghiệp và sản phẩm kỹ thuật từ giao diện đến hạ tầng triển khai.',
      en: 'Enterprise platforms and engineering builds spanning modern frontends to automated infrastructure.',
    },
    releaseCount: (count: number, locale: Locale) =>
      locale === 'vi' ? `${String(count).padStart(2, '0')} DỰ ÁN` : `${String(count).padStart(2, '0')} SYSTEMS`,
    searchPlaceholder: {
      vi: 'Tìm dự án hoặc công nghệ (React, K8s, Flutter...)',
      en: 'Search systems or stack (React, K8s, Flutter...)',
    },
    allFilter: { vi: 'Tất cả', en: 'All' },
    emptyTitle: { vi: 'Không tìm thấy dự án phù hợp', en: 'No matching systems' },
    emptySubtitle: {
      vi: 'Thử từ khóa khác hoặc đặt lại bộ lọc để xem toàn bộ danh sách.',
      en: 'Try another keyword or reset filters to browse the complete index.',
    },
    specimenLabel: { vi: 'HỒ SƠ DỰ ÁN', en: 'PROJECT SPECIMEN' },
    specsCount: (count: number, locale: Locale) =>
      locale === 'vi'
        ? `${count} hạng mục kỹ thuật`
        : `${count} engineering ${count === 1 ? 'spec' : 'specs'}`,
    techStackHeading: { vi: 'Công nghệ sử dụng', en: 'Architecture Stack' },
    tracklistHeading: {
      vi: 'Kiến trúc & Thử thách kỹ thuật',
      en: 'Engineering Specs & Challenges',
    },
    tracklistHint: {
      vi: 'Chọn từng hạng mục để mở chi tiết bài toán và giải pháp triển khai.',
      en: 'Select any specification row to inspect the challenge and technical solution.',
    },
    colTitle: { vi: 'Hạng mục / Thử thách', en: 'Specification / Challenge' },
    colCategory: { vi: 'Lĩnh vực', en: 'Domain' },
    colImpact: { vi: 'Kết quả', en: 'Impact' },
    challengeLabel: { vi: 'Bài toán', en: 'Challenge' },
    solutionLabel: { vi: 'Giải pháp', en: 'Solution' },
    galleryHeading: { vi: 'Ảnh chụp hệ thống', en: 'System Captures' },
    placeholderNotice: {
      vi: 'Dữ liệu mẫu — chỉnh sửa tại src/data/projects.ts',
      en: 'Placeholder data — edit in src/data/projects.ts',
    },
  },
  sideProjects: {
    title: { vi: 'Sản phẩm đang chạy', en: 'Live Side Projects' },
    subtitle: {
      vi: 'Các ứng dụng cá nhân và công cụ web đã triển khai thực tế.',
      en: 'Shipped personal web applications, storefronts, and utilities running live.',
    },
    count: (count: number, locale: Locale) =>
      locale === 'vi'
        ? `${String(count).padStart(2, '0')} SẢN PHẨM`
        : `${String(count).padStart(2, '0')} LIVE APPS`,
  },
  skills: {
    eyebrow: { vi: '02 // NĂNG LỰC KỸ THUẬT', en: '02 // TECHNICAL CAPABILITIES' },
    title: { vi: 'Kỹ năng & Công nghệ', en: 'Skills & Stack' },
    subtitle: {
      vi: 'Hệ sinh thái công nghệ tôi sử dụng hằng ngày từ giao diện tương tác đến hạ tầng production.',
      en: 'Technologies I engineer with daily from interactive interfaces to production infrastructure.',
    },
    allDomains: { vi: 'Tất cả lĩnh vực', en: 'All Domains' },
    browseDomains: { vi: 'Khám phá theo lĩnh vực', en: 'Core Domains' },
    stackList: { vi: 'Chi tiết công nghệ', en: 'Technology Matrix' },
  },
  experience: {
    eyebrow: { vi: '03 // HÀNH TRÌNH NGHỀ NGHIỆP', en: '03 // CAREER LOG' },
    title: { vi: 'Kinh nghiệm làm việc', en: 'Work Experience' },
    subtitle: {
      vi: 'Dòng thời gian công việc, vai trò và những hệ thống đã tham gia xây dựng.',
      en: 'Chronological record of roles, responsibilities, and production systems built.',
    },
    currentBadge: { vi: 'HIỆN TẠI', en: 'CURRENT' },
    highlightsTitle: { vi: 'Đóng góp nổi bật', en: 'Key Contributions' },
  },
  contact: {
    eyebrow: { vi: '04 // KẾT NỐI TRỰC TIẾP', en: '04 // INITIATE CONTACT' },
    title: { vi: 'Liên hệ & Kết nối', en: 'Get in Touch' },
    subtitle: {
      vi: 'Luôn sẵn sàng trao đổi về cơ hội Fullstack / DevOps, dự án freelance hoặc chia sẻ kỹ thuật.',
      en: 'Open to discussing Fullstack / DevOps roles, freelance architecture, or technical collaboration.',
    },
    directTitle: { vi: 'Kênh trực tiếp', en: 'Direct Channels' },
    formTitle: { vi: 'Gửi tin nhắn nhanh', en: 'Send a Transmission' },
    nameLabel: { vi: 'Tên của bạn', en: 'Your Name' },
    namePlaceholder: { vi: 'Nguyễn Văn A', en: 'Jane Doe' },
    emailLabel: { vi: 'Email', en: 'Email' },
    emailPlaceholder: { vi: 'ban@domain.com', en: 'you@domain.com' },
    messageLabel: { vi: 'Nội dung', en: 'Message' },
    messagePlaceholder: {
      vi: 'Chia sẻ ngắn gọn về dự án hoặc cơ hội bạn muốn trao đổi...',
      en: 'Share a brief overview of the project or opportunity...',
    },
    errName: { vi: 'Vui lòng nhập tên của bạn.', en: 'Please enter your name.' },
    errEmail: { vi: 'Vui lòng nhập địa chỉ email hợp lệ.', en: 'Please enter a valid email address.' },
    errMessage: { vi: 'Nội dung cần tối thiểu 10 ký tự.', en: 'Message should be at least 10 characters.' },
    errSubmit: {
      vi: 'Gửi thất bại, vui lòng thử lại hoặc dùng nút sao chép email.',
      en: 'Failed to send. Please try again or copy my email directly.',
    },
    successTitle: { vi: 'Đã nhận tin nhắn!', en: 'Message received!' },
    successBody: {
      vi: 'Cảm ơn bạn đã liên hệ. Tôi sẽ phản hồi trong thời gian sớm nhất.',
      en: 'Thanks for reaching out. I will respond shortly.',
    },
    mailtoFallbackNote: {
      vi: 'Biểu mẫu sẽ mở ứng dụng email mặc định của bạn (hoặc gửi trực tiếp khi cấu hình VITE_CONTACT_ENDPOINT).',
      en: 'Form opens your mail client by default (or submits directly once VITE_CONTACT_ENDPOINT is configured).',
    },
  },
  notFound: {
    code: '404',
    eyebrow: { vi: 'ERR // KHÔNG TÌM THẤY ĐƯỜNG DẪN', en: 'ERR // ROUTE NOT FOUND' },
    title: { vi: 'Không tìm thấy trang', en: 'Route Not Found' },
    subtitle: {
      vi: 'Đường dẫn bạn truy cập không tồn tại hoặc nội dung đã được di chuyển.',
      en: 'The path you requested does not exist or has been relocated.',
    },
    backHome: { vi: 'Về trang chủ', en: 'Back to Home' },
  },
} as const;

export const categoryLabels: Record<ProjectCategory, { vi: string; en: string }> = {
  fullstack: { vi: 'Fullstack', en: 'Fullstack' },
  frontend: { vi: 'Frontend', en: 'Frontend' },
  mobile: { vi: 'Mobile', en: 'Mobile' },
  devops: { vi: 'DevOps / K8s', en: 'DevOps / K8s' },
  creative: { vi: '3D / Creative', en: '3D / Creative' },
};

export const statusLabels: Record<ProjectStatus, { vi: string; en: string }> = {
  production: { vi: 'Production', en: 'Production' },
  'in-progress': { vi: 'Đang phát triển', en: 'In Progress' },
  'open-source': { vi: 'Open Source', en: 'Open Source' },
  concept: { vi: 'Concept', en: 'Concept' },
};

export const skillLevelLabels: Record<SkillLevel, { vi: string; en: string }> = {
  core: { vi: 'Cốt lõi', en: 'Core' },
  proficient: { vi: 'Thành thạo', en: 'Proficient' },
  familiar: { vi: 'Quen thuộc', en: 'Familiar' },
};
