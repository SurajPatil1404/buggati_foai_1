# Bugatti Chiron Showcase

A cinematic, ultra-premium single-page website for the Bugatti Chiron, built with Next.js 14+, Tailwind CSS v4, and Framer Motion.

## Features

- **Cinematic Scroll Experience**: Smooth 3D-like car rotation using an HTML5 Canvas image sequence.
- **HUD-Style Overlays**: Scroll-synced animations for a futuristic, premium feel.
- **Responsive Design**: Optimized for all devices with high-DPI support.
- **Performance**: Efficient image preloading and rendering.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `app/page.tsx`: Main entry point orchestrating the scroll experience.
- `components/ScrollCanvas.tsx`: Handles the canvas rendering logic.
- `components/Experience.tsx`: Manages scroll-based text animations.
- `public/images/buggati-sequence/`: Contains the 145 frames for the rotation animation.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Language**: TypeScript

## License

This project is for educational purposes. All Bugatti assets are property of their respective owners.
