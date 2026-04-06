# WebDesign Hotel Template

A luxury hotel website template built with Next.js 16, Tailwind CSS v4, and React 19.

## Quick Start

1. Install dependencies: `npm install`
2. Edit content: `lib/content.ts`
3. Add images: `public/images/`
4. Run dev server: `npm run dev`
5. Build for production: `npm run build`

## Customization

All content is in `lib/content.ts`. Edit this file to change:
- Business name, contact details, social links
- Hero carousel slides
- Services/rooms
- Offers and packages
- Testimonials
- Gallery images
- About page content
- Color theme (via `theme` object)

Components read from this file — no need to edit component code for standard customizations.

## Deployment

### Railway
```bash
railway login
railway init
railway up
```

### Vercel
```bash
vercel deploy
```
