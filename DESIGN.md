# Design System & Architecture — `HaiPhuc-portfolio`

> **Style:** Pure Monochrome & Liquid Chrome (Editorial Multi-Page SOTY)
> **Stack:** React 19 · Vite 8 · TypeScript · Tailwind CSS v4 · React Router v7 · `framer-motion` · `three`

---

## 1. Visual Identity & Core Principles

Portfolio cá nhân của **Phạm Hải Phúc** được đồng bộ 100% theo ngôn ngữ **Pure Monochrome & Liquid Chrome** từ `always.haiphuc | Links` — sắc cạnh, tối giản kiến trúc, tương phản đơn sắc tuyệt đối từ khối 3D WebGL cho tới từng đường kẻ chỉ `1px`.

### Nguyên tắc cốt lõi
1. **Một hệ màu đơn sắc duy nhất:** Obsidian Black (`#08080a`) – Graphite (`#111114`) – Liquid Silver / Bone White (`#f4f4f2`), hỗ trợ chuyển sang **Light Gallery Paper (`#f4f4f1`) – Carbon Ink (`#0d0d0f`)** qua `ThemeToggle` (`localStorage`: `hp-portfolio-theme`).
2. **Hình học kiến trúc sắc cạnh:** Góc vuông sắc (`border-radius: 2px`), đường kẻ `1px` (`var(--outline)`), thẻ công nghệ cắt góc vát 45° (`clip-path: polygon(...)`), và hiệu ứng **đảo màu (invert) đen–trắng** dứt khoát khi hover.
3. **100% Native Zero-Lag Scroll:** Không khóa khung `h-dvh` và không dùng `lenis`; toàn bộ cuộn chạy bằng passive window scroll listener + `framer-motion` `MotionValue` trực tiếp trên GPU.
4. **Sân khấu 3D phục vụ nội dung:** Khối 3D `HP` Chrome tỏa sáng 100% ở Hero của Trang chủ, chạy choreography qua 5 chương, và tự động lùi sâu hạ sáng (`presence: 0.16`) khi vào các trang con nhiều văn bản (`/projects`, `/projects/:slug`, `/skills`, `/experience`, `/contact`).

---

## 2. Color Tokens (`src/index.css`)

| Token | Dark Obsidian (Mặc định) | Light Gallery Paper | Mục đích |
| :--- | :--- | :--- | :--- |
| `--canvas` | `#08080a` | `#f4f4f1` | Nền trang gốc |
| `--surface` | `#111114` | `#e9e9e4` | Bề mặt phụ, Specimen Plate, input |
| `--surface-high` | `rgba(255, 255, 255, 0.08)` | `rgba(13, 13, 15, 0.07)` | Nền nút active / hover nhẹ |
| `--glass` | `rgba(14, 14, 17, 0.84)` | `rgba(244, 244, 241, 0.88)` | Tile kính mờ, badge, nút phụ |
| `--glass-strong` | `rgba(10, 10, 12, 0.94)` | `rgba(250, 250, 248, 0.95)` | Bảng mục lục, ticker, card chính |
| `--ink` | `#f4f4f2` | `#0d0d0f` | Chữ chính, viền nhấn & nền invert |
| `--muted-bright` | `#cfcfd6` | `#2e2e34` | Mô tả, nội dung phụ tương phản cao |
| `--muted` | `#9a9aa2` | `#5b5b63` | Mã số chương, domain, metadata |
| `--outline` | `rgba(255, 255, 255, 0.14)` | `rgba(13, 13, 15, 0.15)` | Đường kẻ chỉ mảnh `1px` |
| `--outline-strong` | `rgba(255, 255, 255, 0.28)` | `rgba(13, 13, 15, 0.32)` | Viền card, khung nút, mép bảng |
| `--danger` | `#e55365` | `#c81e36` | Thông báo lỗi xác thực biểu mẫu |

---

## 3. Locale-Aware Typography System (`index.html`, `src/index.css`)

| Vai trò | Font Family | CSS Variable | Ứng dụng |
| :--- | :--- | :--- | :--- |
| **Display ASCII & Numerals** | `Syne` (`700`, `800`) | `--font-display` | Hero `PHAM / HAIPHUC`, số thứ tự lớn `01–04`, `404`, `00%`, tiêu đề bản tiếng Anh (`html[lang="en"]`) |
| **UI & Tiếng Việt** | `Chakra Petch` (`400–700`) | `--font-edgy` | Body, toàn bộ tiêu đề & tên dự án bản tiếng Việt (`html[lang="vi"]` → `--font-heading`), Tech Stack |
| **Telemetry / Code** | `Geist Mono` (`400–700`) | `--font-geist-mono` | Mã chương `01 //`, `%` cuộn, nhãn nút CTA, metadata, con trỏ ngữ cảnh |

---

## 4. 3D WebGL Centerpiece (`src/components/soty/WebGLStage.tsx`)

- **Model:** **3D Monogram `HP` Chrome Sculpture** dựng hoàn toàn bằng code (`THREE.Shape` + `THREE.Path` khoét lỗ `P` thật + `THREE.ExtrudeGeometry` bevel 8 đoạn).
- **Vật liệu & Ánh sáng:** `MeshPhysicalMaterial` (`metalness: 0.98`, `roughness: 0.12`, `clearcoat: 0.9`, `iridescence: 0.12`), `PMREMGenerator` + `RoomEnvironment`, hệ 3 đèn studio thích ứng Dark/Light, vòng quỹ đạo `TorusGeometry`, và 700 hạt stardust (`THREE.Points`).
- **2 Chế độ hoạt động mượt (không khởi tạo lại WebGL context khi chuyển trang):**
  - `mode="home"` (`/`): 5-Act Choreography (`Hero 1.00` → `Projects 0.22` → `Side Projects 0.22 + H/P split on hover` → `Tech Stack 0.76` → `Finale 0.36`); trên mobile (`<= 767px`), tách tầng dọc để 3D `HP` nổi ở nửa trên Hero (`y = +1.34`, `scale × 0.59`).
  - `mode="subpage"` (các trang con): lùi sâu (`z = -3.4`, `scale = 0.72`, `presence = 0.16`) làm bóng nền chrome dịu, đảm bảo độ đọc tối đa.
- **An toàn & Hiệu năng:** Giới hạn `dpr <= 2`, tạm dừng `rAF` khi `document.hidden`, chuyển sang `.webgl-fallback` khi mất context hoặc bật `prefers-reduced-motion: reduce`.

---

## 5. Layering Stack & Architecture

- `z-index: 1` — `WebGLStage` (`position: fixed; inset: 0; pointer-events: none`)
- `z-index: 10` — `.soty-main` & `.site-footer` (native document scroll, `overflow-x: clip`)
- `z-index: 45` — `FloatingPreviewCard` (thẻ preview 3D đơn sắc bám chuột trên Side Projects ledger, desktop `pointer: fine`)
- `z-index: 50` — `TopBar` (fixed `56px` glass bar: wordmark, 5 route links với `layoutId` active box, `VI/EN`, `☾/☀`, `%` cuộn, GitHub, mobile drawer, thanh tiến độ `2px`)
- `z-index: 70` — Copy `.toast`
- `z-index: 90` — `CustomCursor` (desktop `pointer: fine`, tự reset khi chuyển trang)
- `z-index: 100` — `PreloaderCurtain` (`00% → 100%` rồi kéo rèm lên và tự gỡ khỏi DOM)

---

## 6. File Map

| File | Trách nhiệm |
| :--- | :--- |
| `index.html` | Nạp `Syne`, `Chakra Petch`, `Geist Mono`, metadata SEO & script đồng bộ `data-theme` trước paint |
| `src/index.css` & `src/styles/soty.css` | Tokens Dark/Light, `--font-heading` theo `lang`, SOTY primitives, GPU glitch keyframes & responsive |
| `src/context/ThemeContext.tsx` | Quản lý Dark/Light (`data-theme` + `localStorage`) |
| `src/context/LanguageContext.tsx` | Song ngữ VI/EN đồng bộ `document.documentElement.lang` |
| `src/components/soty/ScrollDirector.tsx` | Passive window scroll `MotionValue`s, velocity, hoverBoost & contextual cursor |
| `src/components/soty/WebGLStage.tsx` | Three.js 3D Monogram `HP` Chrome Sculpture (chế độ `home` & `subpage`) |
| `src/components/soty/MotionPrimitives.tsx` | `KineticEdgyTitle`, `EdgySlashTicker`, `GlitchHeading`, `TextScramble`, `ScrollScaleHeading`, `Magnetic`, `TiltCard`, `CurtainReveal` |
| `src/components/soty/PreloaderCurtain.tsx` | Màn mở đầu `00% → 100%` |
| `src/components/soty/CustomCursor.tsx` | Con trỏ tùy biến đổi nhãn đơn sắc trên desktop |
| `src/components/layout/TopBar.tsx` & `Footer.tsx` | Thanh điều hướng kính cố định, mobile drawer & Footer kèm `ThemeToggle` |
| `src/pages/*` | 6 trang chính (`Home`, `Projects`, `ProjectDetail`, `Skills`, `Experience`, `Contact`) + `NotFound` |
