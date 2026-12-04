import type { Locale, ProjectCategory, ProjectStatus, SkillLevel } from '../types/portfolio';

export const uiText = {
  nav: {
    home: { vi: 'Trang chủ', en: 'Home' },
    projects: { vi: 'Dự án', en: 'Projects' },
    skills: { vi: 'Kỹ năng', en: 'Skills' },
    experience: { vi: 'Kinh nghiệm', en: 'Experience' },
    contact: { vi: 'Liên hệ', en: 'Contact' },
    libraryTitle: { vi: 'Thư viện dự án', en: 'Project Library' },
    skipToContent: { vi: 'Bỏ qua đến nội dung chính', en: 'Skip to main content' },
    goBack: { vi: 'Quay lại', en: 'Go back' },
    goForward: { vi: 'Tiến tới', en: 'Go forward' },
  },
  actions: {
    viewProjects: { vi: 'Xem dự án', en: 'Explore projects' },
    downloadCv: { vi: 'Tải CV', en: 'Download CV' },
    contactMe: { vi: 'Liên hệ', en: 'Contact' },
    viewAll: { vi: 'Xem tất cả', en: 'Show all' },
    liveDemo: { vi: 'Xem trực tiếp', en: 'Live demo' },
    sourceCode: { vi: 'Mã nguồn', en: 'Source code' },
    backToProjects: { vi: 'Danh sách dự án', en: 'All projects' },
    copyEmail: { vi: 'Sao chép email', en: 'Copy email' },
    copied: { vi: 'Đã sao chép', en: 'Copied' },
    sendMessage: { vi: 'Gửi tin nhắn', en: 'Send message' },
    sending: { vi: 'Đang gửi...', en: 'Sending...' },
    resetFilters: { vi: 'Xóa bộ lọc', en: 'Reset filters' },
    openProject: { vi: 'Mở chi tiết dự án', en: 'Open project details' },
    visitSite: { vi: 'Mở trang web', en: 'Visit live app' },
  },
  home: {
    availableBadge: { vi: 'Sẵn sàng trao đổi & kết nối', en: 'Open to opportunities' },
    greeting: { vi: 'Xin chào, tôi là', en: "Hi, I'm" },
    quickPicksTitle: { vi: 'Dự án nổi bật', en: 'Featured Releases' },
    quickPicksSubtitle: {
      vi: 'Mỗi dự án là một album gồm các tính năng và thử thách kỹ thuật.',
      en: 'Each project is an album of features and engineering challenges.',
    },
    topGenresTitle: { vi: 'Chuyên môn cốt lõi', en: 'Core Genres' },
    latestRoleTitle: { vi: 'Chặng đường hiện tại', en: 'Current Rotation' },
    seeTimeline: { vi: 'Xem toàn bộ timeline', en: 'Full timeline' },
  },
  projects: {
    title: { vi: 'Thư viện dự án', en: 'Projects Library' },
    subtitle: {
      vi: 'Tự động cập nhật từ danh sách phát hành trong hồ sơ kỹ thuật.',
      en: 'Automatically rendered from the engineering release catalog.',
    },
    releaseCount: (count: number, locale: Locale) =>
      locale === 'vi' ? `${count} dự án` : `${count} ${count === 1 ? 'release' : 'releases'}`,
    searchPlaceholder: {
      vi: 'Tìm dự án hoặc công nghệ (React, K8s, Flutter...)',
      en: 'Search projects or stack (React, K8s, Flutter...)',
    },
    allFilter: { vi: 'Tất cả', en: 'All' },
    emptyTitle: { vi: 'Không tìm thấy dự án phù hợp', en: 'No matching projects' },
    emptySubtitle: {
      vi: 'Thử từ khóa khác hoặc đặt lại bộ lọc để xem toàn bộ danh sách.',
      en: 'Try another keyword or reset filters to browse all releases.',
    },
    albumLabel: { vi: 'ALBUM DỰ ÁN', en: 'PROJECT ALBUM' },
    tracksCount: (count: number, locale: Locale) =>
      locale === 'vi' ? `${count} track kỹ thuật` : `${count} technical ${count === 1 ? 'track' : 'tracks'}`,
    techStackHeading: { vi: 'Công nghệ sử dụng', en: 'Tech Stack' },
    tracklistHeading: { vi: 'Tracklist — Tính năng & Thử thách kỹ thuật', en: 'Tracklist — Features & Engineering Challenges' },
    tracklistHint: {
      vi: 'Nhấn vào từng dòng để xem chi tiết bài toán & giải pháp.',
      en: 'Select any track to inspect the challenge & technical solution.',
    },
    colTitle: { vi: 'Tính năng / Thử thách', en: 'Feature / Challenge' },
    colCategory: { vi: 'Mảng', en: 'Domain' },
    colImpact: { vi: 'Kết quả', en: 'Impact' },
    challengeLabel: { vi: 'Bài toán', en: 'Challenge' },
    solutionLabel: { vi: 'Giải pháp', en: 'Solution' },
    galleryHeading: { vi: 'Ảnh chụp màn hình', en: 'Screenshots' },
    placeholderNotice: {
      vi: 'Dữ liệu mẫu — chỉnh sửa tại src/data/projects.ts',
      en: 'Placeholder data — edit in src/data/projects.ts',
    },
  },
  sideProjects: {
    title: { vi: 'Side Projects', en: 'Side Projects' },
    subtitle: {
      vi: 'Các sản phẩm cá nhân & thử nghiệm web đang chạy trực tiếp.',
      en: 'Live personal products, utilities, and web experiments.',
    },
    count: (count: number, locale: Locale) =>
      locale === 'vi' ? `${count} sản phẩm` : `${count} ${count === 1 ? 'live app' : 'live apps'}`,
  },
  skills: {
    title: { vi: 'Kỹ năng & Công nghệ', en: 'Skills & Stack' },
    subtitle: {
      vi: 'Các mảng công nghệ tôi sử dụng hằng ngày từ giao diện đến hạ tầng triển khai.',
      en: 'Technologies I use daily from interactive frontends to production infrastructure.',
    },
    allGenres: { vi: 'Tất cả mảng', en: 'All Genres' },
    browseGenres: { vi: 'Khám phá theo mảng', en: 'Browse Genres' },
    stackList: { vi: 'Chi tiết công nghệ', en: 'Technology Stack' },
  },
  experience: {
    title: { vi: 'Kinh nghiệm làm việc', en: 'Work Experience' },
    subtitle: {
      vi: 'Dòng thời gian công việc, vai trò và những hệ thống đã tham gia xây dựng.',
      en: 'Chronological timeline of roles, responsibilities, and systems built.',
    },
    currentBadge: { vi: 'Hiện tại', en: 'Current' },
    highlightsTitle: { vi: 'Đóng góp nổi bật', en: 'Key Contributions' },
  },
  contact: {
    title: { vi: 'Liên hệ & Kết nối', en: 'Get in Touch' },
    subtitle: {
      vi: 'Luôn sẵn sàng trao đổi về cơ hội Fullstack / DevOps, dự án freelance hoặc chia sẻ kỹ thuật.',
      en: 'Always open to discussing Fullstack / DevOps opportunities, projects, or tech collaboration.',
    },
    directTitle: { vi: 'Thông tin trực tiếp', en: 'Direct Channels' },
    formTitle: { vi: 'Gửi tin nhắn nhanh', en: 'Send a Quick Note' },
    nameLabel: { vi: 'Tên của bạn', en: 'Your Name' },
    namePlaceholder: { vi: 'Nguyễn Văn A', en: 'Jane Doe' },
    emailLabel: { vi: 'Email', en: 'Email' },
    emailPlaceholder: { vi: 'ban@domain.com', en: 'you@domain.com' },
    messageLabel: { vi: 'Nội dung', en: 'Message' },
    messagePlaceholder: {
      vi: 'Chia sẻ ngắn gọn về dự án hoặc cơ hội bạn muốn trao đổi...',
      en: 'Tell me briefly about your project or opportunity...',
    },
    errName: { vi: 'Vui lòng nhập tên của bạn.', en: 'Please enter your name.' },
    errEmail: { vi: 'Vui lòng nhập địa chỉ email hợp lệ.', en: 'Please enter a valid email address.' },
    errMessage: { vi: 'Nội dung cần tối thiểu 10 ký tự.', en: 'Message should be at least 10 characters.' },
    errSubmit: {
      vi: 'Gửi thất bại, vui lòng thử lại hoặc dùng nút sao chép email.',
      en: 'Failed to send. Please try again or copy my email directly.',
    },
    successTitle: { vi: 'Đã nhận tin nhắn!', en: 'Message sent!' },
    successBody: {
      vi: 'Cảm ơn bạn đã liên hệ. Tôi sẽ phản hồi trong thời gian sớm nhất.',
      en: 'Thanks for reaching out. I will get back to you shortly.',
    },
    mailtoFallbackNote: {
      vi: 'Biểu mẫu sẽ mở ứng dụng email mặc định của bạn (hoặc gửi trực tiếp khi cấu hình VITE_CONTACT_ENDPOINT).',
      en: 'Form opens your mail client by default (or submits directly once VITE_CONTACT_ENDPOINT is configured).',
    },
  },
  nowPlaying: {
    prevProject: { vi: 'Dự án trước', en: 'Previous project' },
    nextProject: { vi: 'Dự án tiếp theo', en: 'Next project' },
    openCurrent: { vi: 'Mở dự án đang chọn', en: 'Open selected project' },
    resetToStatus: { vi: 'Quay lại trạng thái hiện tại', en: 'Back to current status' },
  },
  notFound: {
    code: '404',
    title: { vi: 'Không tìm thấy bản phát hành này', en: 'Track Not Found' },
    subtitle: {
      vi: 'Đường dẫn bạn truy cập không tồn tại hoặc dự án đã được di chuyển.',
      en: 'The route you requested does not exist or has been moved.',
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
  core: { vi: 'Chính', en: 'Core' },
  proficient: { vi: 'Thành thạo', en: 'Proficient' },
  familiar: { vi: 'Quen thuộc', en: 'Familiar' },
};
