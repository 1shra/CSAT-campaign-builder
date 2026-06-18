# Simplified CSAT Campaign Builder

A modern web application for configuring Customer Satisfaction (CSAT) popup campaigns with real-time mobile preview. Built as a production-ready internship assignment showcasing React, TypeScript, and modern frontend architecture.

## Project Overview

This application allows users to design a multi-screen CSAT feedback popup through intuitive **Content** and **Styling** configuration panels. Every change is reflected instantly in a realistic mobile device preview — no save button required. Settings persist automatically to `localStorage`.

## Features

### Content Configuration
- **Initial Feedback Screen** — Title and subtitle with character counts
- **Feedback Screen** — Star or number ratings (1–5), dynamic feedback options (1–10), optional comment field, submit button text
- **Thank You Screen** — Drag-and-drop image upload (PNG, JPG, JPEG, GIF), title, subtitle, and button text

### Styling Configuration
- Color pickers for background, title, subtitle, button, button text, and rating states
- Typography controls (font size slider, font weight select)
- Container border radius slider
- Button width and height sliders

### Live Preview
- Realistic phone mockup with screen switcher (Initial → Feedback → Thank You)
- Interactive rating and option selection in preview
- Instant updates on every configuration change

### Additional
- React Context API for global state management
- LocalStorage persistence (including uploaded images as base64)
- Reset to Default with toast notification
- Form validation with inline error messages
- Fully responsive 3-column layout (sidebar + form + preview)

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI library |
| TypeScript | Type safety |
| Vite 6 | Build tool & dev server |
| Tailwind CSS 4 | Utility-first styling |

## Folder Structure

```
src/
├── components/
│   ├── common/          # Reusable UI primitives
│   │   ├── Button.tsx
│   │   ├── ColorPicker.tsx
│   │   ├── RangeSlider.tsx
│   │   ├── SectionCard.tsx
│   │   ├── TabButton.tsx
│   │   ├── TextInput.tsx
│   │   ├── Toast.tsx
│   │   └── ToggleSwitch.tsx
│   ├── content/         # Content tab forms
│   │   ├── InitialFeedbackForm.tsx
│   │   ├── FeedbackForm.tsx
│   │   └── ThankYouForm.tsx
│   ├── styling/         # Styling tab forms
│   │   └── StylingPanel.tsx
│   └── preview/         # Live preview components
│       ├── PhonePreview.tsx
│       └── RatingPreview.tsx
├── context/
│   └── CampaignContext.tsx
├── hooks/
│   └── useLocalStorage.ts
├── types/
│   └── index.ts
├── pages/
│   └── BuilderPage.tsx
├── data/
│   └── defaults.ts
├── utils/
│   └── validation.ts
├── App.tsx
├── main.tsx
└── index.css
```

## Installation Steps

### Prerequisites
- Node.js 18+ (recommended: 20+)
- npm 9+

### Setup

```bash
# Clone or navigate to the project directory
cd csat-campaign-builder

# Install dependencies
npm install
```

## Development Commands

```bash
# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build Commands

```bash
# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

Production output is generated in the `dist/` directory.

## Deployment Instructions

### Vercel

```bash
npm install -g vercel
vercel
```

Set build command to `npm run build` and output directory to `dist`.

### Netlify

```bash
npm run build
```

Deploy the `dist` folder via Netlify CLI or drag-and-drop in the Netlify dashboard.

Build settings:
- **Build command:** `npm run build`
- **Publish directory:** `dist`

### GitHub Pages

Add to `vite.config.ts`:

```ts
export default defineConfig({
  base: '/your-repo-name/',
  plugins: [react(), tailwindcss()],
});
```

Then build and deploy the `dist` folder to GitHub Pages.

### Static Hosting (any provider)

Run `npm run build` and upload the contents of `dist/` to any static file host (AWS S3, Cloudflare Pages, etc.).

## Screenshots

> Add screenshots of the application here after running locally.

| Desktop Layout | Mobile Layout |
|---|---|
| _Screenshot placeholder_ | _Screenshot placeholder_ |

| Content Tab | Styling Tab |
|---|---|
| _Screenshot placeholder_ | _Screenshot placeholder_ |

| Phone Preview — Initial | Phone Preview — Feedback | Phone Preview — Thank You |
|---|---|---|
| _Screenshot placeholder_ | _Screenshot placeholder_ | _Screenshot placeholder_ |

## License

MIT
