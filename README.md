# DEVETESION — Brutalist Luxury Fashion House

> **Built, not born.**

Website resmi untuk brand fashion **DEVETESION** — dark luxury fashion house dengan aesthetic monolithic brutalism. Website ini dirancang sebagai pengalaman imersif yang terasa seperti memasuki katedral brutalis yang gelap, bukan sekadar browsing e-commerce biasa.

---

## 🎯 Konsep Inti

### MINIMALISME × MAKSIMALISME

**Minimalis di:** Struktur, navigasi, whitespace, interaksi — setiap elemen punya tujuan jelas, tidak ada yang berlebihan.

**Maksimalis di:** Impact visual, kehadiran brand, scale — gambar full-bleed, tipografi besar, momen-momen dramatis saat scroll.

**Hasilnya:** Website yang terasa kosong tapi berat. Sedikit elemen tapi masing-masing elemen punya weight luar biasa. Seperti galeri seni — dinding putih kosong tapi lukisan yang ada di sana membuatmu berhenti dan menatap.

### Avant-Garde + Luxury

**Avant-Garde:**
- Asymmetric layouts yang intentional
- Typography yang bermain dengan scale extreme (sangat besar vs sangat kecil)
- Interaksi yang unexpected tapi functional
- Breaking conventions tanpa breaking usability

**Luxury:**
- Ruang kosong yang berlebihan (negative space sebagai luxury signal)
- Loading screen yang deliberate (bukan cepat, tapi intentional)
- Transisi yang smooth dan berat (tidak bouncy, tidak playful)
- Tidak ada elemen yang "murah" (no popups, no chat widgets, no social proof badges)

---

## 🛠️ Tech Stack

| Kategori | Teknologi |
|----------|-----------|
| **Framework** | Next.js 15 (App Router, Server Components) |
| **Language** | TypeScript (strict mode) |
| **Styling** | Tailwind CSS v4 + CSS Custom Properties |
| **Animation** | Framer Motion (minimal use) |
| **Font** | next/font (Helvetica Neue fallback) |
| **Images** | next/image dengan lazy loading |
| **Deployment** | Vercel |
| **State** | React Server Components (no client state needed) |

---

## 📋 Struktur Halaman

| Halaman | URL | Fungsi |
|---------|-----|--------|
| **Loading Screen** | (overlay) | Animasi intro sebelum website muncul |
| **Homepage** | `/` | Hero statement + season teaser |
| **Collection** | `/collection/[season]` | Grid looks dengan filter |
| **Look Detail** | `/collection/[season]/[look-number]` | Full-bleed image + detail |
| **Archive** | `/archive` | List semua season lampau |
| **The Grid** | `/grid` | Membership/exclusive access |
| **Legal** | `/legal` | Privacy, terms (minimal) |

---

## 🎨 Design System

### Color Palette

```css
/* Backgrounds */
--color-bg: #0a0a0a;          /* Near-black, bukan pure black */
--color-bg-raised: #121214;
--color-bg-elevated: #1a1a1e;

/* Surfaces */
--color-surface: #121214;
--color-surface-hover: #1a1a1e;
--color-surface-active: #2a2a2e;

/* Borders */
--color-border: #2a2a2e;
--color-border-subtle: #1a1a1e;

/* Text */
--color-text: #f0f0f0;
--color-text-muted: #6a6a6e;
--color-text-disabled: #3a3a3e;

/* Accent — gunakan sangat sparingly, max 5% dari area */
--color-accent: #c0c0c0;

/* Special */
--color-bone: #e8e4df;
--color-void: #050507;
```

**Rules:**
- Background selalu near-black, bukan pure black
- Tidak ada warm tones, tidak ada gradients
- Accent color hanya untuk micro-interactions (hover underline, active state)
- Tidak ada color yang "pop" — semua muted, refined

### Typography

```css
/* Font Families */
--font-sans: 'Helvetica Neue', Arial, sans-serif;
--font-mono: 'SF Mono', 'Menlo', monospace;

/* Scale — max 3 sizes per screen */
--text-xs: 10px;    /* Reference marks, timestamps */
--text-sm: 12px;    /* Captions, labels, navigation */
--text-base: 14px;  /* Body text, descriptions */
--text-lg: 18px;    /* Sub-headings, rare use */
--text-xl: 24px;    /* Section headers */
--text-2xl: 36px;   /* Page titles */
--text-4xl: 64px;   /* Hero statements — max 1 per page */
--text-6xl: 120px;  /* Decorative — oversized, partial crop */

/* Tracking — selalu wide */
--tracking-widest: 0.2em;
--tracking-wider: 0.1em;
--tracking-wide: 0.05em;

/* Font weights — thin only */
--font-light: 300;
--font-regular: 400;
```

**Rules:**
- Hanya 3 ukuran font per screen (hierarki, bukan chaos)
- Headings: uppercase + tracking-widest
- Body: sentence case + tracking-wide
- Tidak ada decorative fonts — restrained, architectural
- Font weight max 400 — bold is for emphasis, not for headings

### Motion

```css
--duration-fast: 100ms;
--duration-normal: 200ms;
--duration-slow: 300ms;
--duration-deliberate: 600ms;  /* Untuk loading screen transitions */

--ease-in: cubic-bezier(0.4, 0, 1, 1);
--ease-out: cubic-bezier(0, 0, 0.2, 1);
--ease-deliberate: cubic-bezier(0.25, 0, 0.15, 1);  /* Heavy, deliberate */
```

**Rules:**
- Tidak ada spring animations
- Tidak ada bouncy transitions
- Hover: opacity shift saja, tidak ada transforms
- Page transitions: fade to dark (200ms)
- Scroll reveals: fade-in from bottom, subtle, heavy
- Loading screen: deliberate, tidak terburu-buru

---

## 🚀 Getting Started

### Prerequisites

- Node.js 20.x atau lebih baru
- npm atau pnpm
- Vercel account (untuk deployment)

### Installation

```bash
# Clone repository
git clone <repository-url>
cd devetesion

# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

### Environment Variables

Buat file `.env.local` di root directory:

```env
# Tambahkan environment variables di sini jika diperlukan
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## 📁 Project Structure

```
devetesion/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout dengan ClientLayout wrapper
│   │   ├── page.tsx            # Homepage
│   │   ├── collection/         # Collection pages
│   │   │   └── [season]/       # Dynamic season route
│   │   │       ├── page.tsx    # Collection grid
│   │   │       └── [look]/     # Look detail route
│   │   │           └── page.tsx
│   │   ├── archive/            # Archive page
│   │   │   └── page.tsx
│   │   ├── grid/               # The Grid membership page
│   │   │   └── page.tsx
│   │   └── legal/              # Legal pages
│   │       └── page.tsx
│   ├── components/             # Reusable components
│   │   ├── ui/                 # UI primitives
│   │   ├── layout/             # Layout components (Header, Footer)
│   │   └── sections/           # Page sections
│   └── lib/                    # Utilities dan helpers
├── public/
│   └── images/                 # Static assets
├── tailwind.config.ts          # Tailwind configuration
├── tsconfig.json               # TypeScript configuration
└── next.config.mjs             # Next.js configuration
```

---

## 🎬 Fitur Utama

### Loading Screen

Loading screen adalah **pintu masuk** ke dunia DEVETESION. Bukan sekadar spinner — ini adalah momen pertama user berinteraksi dengan brand.

**Behavior:**
- Trigger: First visit + navigasi antar halaman utama
- Durasi: Minimum 1.2 detik, maksimum 2.5 detik
- Transisi keluar: Fade to black (300ms) → Content fade in (400ms)
- Easter egg: Klik/spaces saat loading = durasi dipersingkat jadi 0.5 detik

### Navigation

**Desktop Nav:**
- Brand di kiri, hamburger menu di kanan
- Slide-in menu dari kanan (width 280px)
- Overlay dark 50% opacity

**Mobile Nav:**
- Same structure, slide-in menu full-width
- Touch targets minimum 44px

### Page Transitions

- Navigate: Current page fade to black (200ms) → Loading screen → New page fade in (400ms)
- Within collection (look detail): No loading screen, direct fade (200ms)
- Back button: Instant, no animation

### Scroll Reveals

- Grid items: Fade-in + slight translate-y (10px) saat scroll into view
- Duration: 300ms, ease-out
- Stagger: 50ms antara items yang adjacent
- Tidak ada parallax, tidak ada scroll-jacking

### Keyboard Navigation

- `Tab`: Visible focus ring (2px, bone color, outline)
- `Enter`: Activate focused element
- `Escape`: Close menu, go back
- `Arrow keys`: Prev/next look di look detail page

---

## 📱 Responsive Breakpoints

| Breakpoint | Width | Layout Changes |
|------------|-------|----------------|
| **Desktop** | >1024px | Collection grid: 3 kolom, Hero: 70vh, Padding: 48px |
| **Tablet** | 640px — 1024px | Collection grid: 2 kolom, Hero: 60vh, Padding: 32px |
| **Mobile** | <640px | Collection grid: 1 kolom, Hero: 50vh, Padding: 24px |

---

## ✅ Quality Standards

### Visual
- [x] Background #0a0a0a sampai #121214 (bukan pure black, bukan grey)
- [x] Tidak ada warm tones di mana pun
- [x] Tidak ada gradient backgrounds
- [x] Tidak ada rounded corners beyond 4px
- [x] Max 3 font sizes per screen
- [x] Semua headings uppercase + tracking-wide
- [x] Tidak ada exclamation marks di copy

### Layout
- [x] Tidak ada card-based layouts
- [x] Massive negative space present
- [x] Footer max 3 lines
- [x] Asymmetric composition di minimal satu halaman

### Interaction
- [x] Tidak ada bouncy animations
- [x] Tidak ada hover transforms (opacity only)
- [x] Tidak ada parallax scrolling
- [x] Page transitions fast (max 200ms fade)
- [x] Loading screen ada dan deliberate

### Accessibility
- [x] Semua images ada alt text
- [x] Semua interactive elements keyboard accessible
- [x] Focus ring visible dan styled
- [x] prefers-reduced-motion respected
- [x] Mobile touch targets 44px minimum

### Performance
- [x] LCP < 2.5s
- [x] CLS < 0.1
- [x] Initial bundle < 200KB
- [x] Images dengan lazy loading dan proper sizing

---

## 🚫 Anti-Patterns (Yang Dihindari)

Website ini **TIDAK** mengandung:

- ❌ Hero section dengan smiling people
- ❌ Testimonial carousel
- ❌ "About Us" origin story
- ❌ Newsletter signup popup
- ❌ Social proof badges
- ❌ Rounded cards dengan shadows
- ❌ Gradient backgrounds
- ❌ Stock photography
- ❌ "Learn More" buttons
- ❌ Hamburger menu di desktop (kecuali untuk minimalism)
- ❌ Breadcrumb navigation
- ❌ Search bar di header
- ❌ Footer dengan 4 kolom
- ❌ Chat widget
- ❌ Back-to-top button
- ❌ Toast notifications
- ❌ Modal popups

---

## 📝 Copy Guidelines

### Tone of Voice

- **Factual, bukan persuasive**
- **Confident, bukan desperate**
- **Minimal, bukan bertele-tele**
- **Tidak ada rhetorical questions**
- **Tidak ada exclamation marks**

### Contoh Copy

**Homepage:**
```
S12.

MOTORSPORT COUTURE

[ SHOP S12 ]
```

**Collection Header:**
```
S12 · MOTORSPORT COUTURE
30 looks · No restocks
```

**Archive Quote:**
```
"Once the grid clears, it's gone."
```

**The Grid:**
```
Early access to collections.
Behind the lens content.
First purchase window.

Free: Email list.
Paid: Early access + exclusives.
```

---

## 🔧 Development Commands

```bash
# Development
npm run dev          # Start dev server at localhost:3000
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Type checking
npx tsc --noEmit     # Check TypeScript types

# Clean build
rm -rf .next && npm run build
```

---

## 🚀 Deployment

### Vercel (Recommended)

1. Push code ke GitHub/GitLab
2. Connect repository ke Vercel
3. Deploy otomatis pada setiap push ke main branch

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy manual
vercel
```

### Environment Variables di Vercel

Tambahkan di Vercel dashboard:
- `NEXT_PUBLIC_SITE_URL` — URL production website

---

## 📊 Performance Targets

| Metric | Target | Status |
|--------|--------|--------|
| **LCP** (Largest Contentful Paint) | < 2.5s | ✅ |
| **FID** (First Input Delay) | < 100ms | ✅ |
| **CLS** (Cumulative Layout Shift) | < 0.1 | ✅ |
| **FCP** (First Contentful Paint) | < 1.5s | ✅ |
| **TTI** (Time to Interactive) | < 3.5s | ✅ |
| **Bundle Size** (Initial) | < 200KB | ✅ |

---

## 🧪 Testing

```bash
# Run Lighthouse audit
npm run lighthouse

# Check accessibility
npm run axe

# Test responsive
# Buka Chrome DevTools → Toggle Device Toolbar
# Test di: iPhone SE, iPad Pro, Desktop 1920x1080
```

---

## 📄 License

© DEVETESION. All rights reserved.

**Built, not born.**

---

## 🙏 Credits

- **Design Direction:** Monolithic Brutalism
- **Typography:** Helvetica Neue, SF Mono
- **Inspiration:** Dark luxury fashion houses, brutalist architecture, avant-garde galleries

---

## 📞 Contact

Untuk pertanyaan atau kolaborasi:

- **Website:** [devetesion.com](https://devetesion.com)
- **Email:** contact@devetesion.com

---

> **DEVETESION tidak meminta perhatian. DEVETESION mengambilnya.**
