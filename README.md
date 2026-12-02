# Cultre Boat — Design & Social Redesign

A refined, responsive Next.js (App Router + TypeScript + Tailwind CSS) redesign of the **Design** and **Social** pages for **Cultre Boat** ([cultreboat.com](https://cultreboat.com/)).

## Implemented Pages

- **`/design`** (also redirected from `/`): Editorial Design portfolio featuring Cultre Boat's *Decoding Branding* framework (*Brand Identity Design*, *Tone Of Voice*, *Campaign Art Direction*), discipline filters, an asymmetric 12-column editorial grid with zero-CLS aspect containers, shimmer loading states, and a keyboard/touch-accessible fullscreen lightbox.
- **`/social`**: Filterable Social client directory across `All`, `Fashion`, `Accessories`, `Lifestyle`, `Beauty`, `Food`, `Decor/Home`, and `Creators`, displaying 36 verified Cultre Boat clients with instant category filtering, subtle transition animations, and click-to-open multi-slide client galleries.

## Shared Experience

- Responsive sticky navigation (`Navbar` + `MobileMenu`) featuring Cultre Boat's signature maritime symbols (Anchor, Bubbles, Lighthouse), active page indicators for `Design` and `Social`, and clearly marked external links for `PR`, `About`, and `Contact` pointing to `cultreboat.com`.
- Shared `ImageLightbox` supporting previous/next arrows, bottom thumbnail strip, `ArrowLeft` / `ArrowRight` / `Escape` keyboard controls, mobile touch swipe, loading skeletons, and error fallback states.

## Tech Stack

- **Next.js 16** (App Router)
- **React 19** & **TypeScript**
- **Tailwind CSS v4**
- **Lucide React** (`lucide-react`)

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Quality Checks

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Keep the default build command (`npm run build`) and output directory (`.next`), then click **Deploy**.
