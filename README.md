# Ritu Jha · Portfolio

Personal website of **Ritu Jha**, Software Engineer at Microsoft Azure AI, building the infrastructure that runs AI at scale: LLM inference, GPU capacity and distributed control planes.

**Live site:** https://ritu-jha.vercel.app (update this link after the first deploy)

## Highlights

- Interactive neural-network hero that reacts to the cursor
- Animated diagram of how an LLM request reaches a GPU
- 3D tilt cards with cursor-following glow, magnetic buttons, count-up stats, scroll reveals and a scroll progress bar
- Respects `prefers-reduced-motion`
- Fully static export: fast, free to host, nothing server-side to attack

## Tech stack

[Next.js](https://nextjs.org) · React · TypeScript · [Tailwind CSS](https://tailwindcss.com) · [Framer Motion](https://www.framer.com/motion/) · hosted on [Vercel](https://vercel.com)

## Edit the content

All text lives in [`lib/data.ts`](lib/data.ts): profile links, stats, experience, projects, skills, certifications and awards. Change it there and the whole site updates.

Other files you might touch:

| File | What it is |
|---|---|
| `public/ritu.jpg` | Profile photo |
| `public/Ritu_Jha_Resume.pdf` | Resume behind every "Resume" button (public copy, no phone number) |
| `tailwind.config.ts` | Colors and fonts |
| `components/` | Animated pieces (hero, pipeline diagram, cards) |

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in ./out
```

## Deploy

Import this repository at [vercel.com/new](https://vercel.com/new). Vercel detects Next.js automatically; every push to `main` redeploys.
