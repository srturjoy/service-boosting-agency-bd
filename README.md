# Boosting Agency BD — Official Website & Service Portal

> One-Stop Digital Marketing Solution in Bangladesh. A modern, lightweight, high-performance web portal built for high conversion, lightning-fast mobile loading, and seamless deployment on **Cloudflare Pages**.

---

## 🚀 Overview

Boosting Agency BD brings Meta Ads, Google Ads, YouTube Marketing, TikTok Campaigns, Server-Side CAPI Tracking, SEO, and Graphic Design under a single cohesive platform.

- **100+ Cataloged Digital Services**: Instant lookup, live filtering, and interactive price estimates.
- **Bilingual Experience**: Instant one-click toggle between English and Bengali (বাংলা).
- **Theme Support**: High-contrast Light Mode and Dark Mode.
- **Conversion-Optimized WhatsApp Routing**: Pre-filled contextual WhatsApp messaging for every service, category, and custom estimate.
- **Zero Server Overhead**: 100% static production build ready for global edge distribution via Cloudflare Pages CDN.

---

## 🛠️ Tech Stack

- **Framework**: [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite 6](https://vitejs.dev/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Motion](https://motion.dev/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Target Platform**: [Cloudflare Pages](https://pages.cloudflare.com/)

---

## 📁 Project Structure

```text
├── public/
│   ├── _headers         # Cloudflare Pages security & caching policy headers
│   ├── _redirects       # Cloudflare Pages SPA client-side routing fallback
│   ├── 404.html         # Custom static fallback page
│   ├── favicon.svg      # SVG brand icon
│   ├── robots.txt       # Search engine & AI crawler rules
│   └── sitemap.xml      # Full XML sitemap covering all routes & services
├── src/
│   ├── components/      # Modular React UI components
│   ├── data/            # Structured service catalogs, categories, FAQs, and translations
│   ├── hooks/           # Custom React hooks (e.g., useModalHistory)
│   ├── utils/           # Helper utilities & WhatsApp generator
│   ├── types.ts         # Global TypeScript definitions
│   ├── App.tsx          # Main application orchestrator
│   ├── main.tsx         # React root mounting point
│   └── index.css        # Tailwind CSS imports
├── index.html           # HTML5 shell with Schema.org JSON-LD & OpenGraph metadata
├── vite.config.ts       # Vite build configuration
├── tsconfig.json        # TypeScript compiler options
└── package.json         # Lean dependencies & build scripts
```

---

## 💻 Local Development

### Prerequisites
- Node.js 18.0.0 or higher
- npm (or pnpm / yarn / bun)

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Local Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Type Checking & Linting
```bash
npm run lint
```

---

## 📦 Production Build

To compile the website into optimized, static production files:

```bash
npm run build
```

This generates a deployable `dist/` directory containing:
- `dist/index.html` — Minified HTML document with embedded Schema.org metadata
- `dist/404.html` — Static 404 error fallback
- `dist/_redirects` — Cloudflare Pages SPA rewrite rule (`/* /index.html 200`)
- `dist/_headers` — Edge caching & security response headers
- `dist/assets/` — Minified, hash-versioned JS and CSS bundles
- `dist/robots.txt` & `dist/sitemap.xml` — SEO crawl files

To preview the production build locally:
```bash
npm run preview
```

---

## ☁️ Cloudflare Pages Deployment Guide

You can deploy this website to Cloudflare Pages using any of the following methods:

### Method 1: Git Integration (Recommended)
1. Push this repository to **GitHub** or **GitLab**.
2. Log into the [Cloudflare Dashboard](https://dash.cloudflare.com/) and navigate to **Workers & Pages** > **Create application** > **Pages** > **Connect to Git**.
3. Select your repository and configure the build settings:
   - **Framework preset**: `Vite` (or `None`)
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: `/` (leave blank or set to root)
   - **Node.js Version**: (Default or `NODE_VERSION: 20`)
4. Click **Save and Deploy**. Cloudflare Pages will automatically build and deploy the site globally on every `git push`.

### Method 2: Direct Upload (Drag & Drop)
1. Run `npm run build` on your local machine to create the `dist/` folder.
2. In Cloudflare Dashboard, go to **Workers & Pages** > **Create application** > **Pages** > **Upload assets**.
3. Create a project name (e.g. `boosting-agency-bd`).
4. Drag and drop the **`dist`** folder directly into the Cloudflare upload area.
5. Click **Deploy site**.

### Method 3: Wrangler CLI
```bash
# Install Wrangler globally or run via npx
npx wrangler pages deploy dist --project-name=boosting-agency-bd
```

---

## ⚙️ Environment Variables

This project is a 100% static, client-side application. **No environment variables or server keys are required** for standard production deployment.

All client communications (WhatsApp inquiries, direct phone, email) connect securely on the client side using verified agency credentials.

---

## 🔒 Security & Performance Features

- **Edge Security Headers**: Pre-configured `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` via `_headers`.
- **Immutable Asset Caching**: 1-year browser and edge cache lifetime for versioned bundle assets (`/assets/*`).
- **SPA Deep Linking**: `_redirects` ensures direct visits or page refreshes on subroutes load seamlessly without 404 errors.
- **Fast First Paint**: Minified SVG branding and preconnected Google Fonts for immediate text rendering.
