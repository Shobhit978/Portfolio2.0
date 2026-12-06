# Shobhit Singh – Portfolio
Next.js 14 · TypeScript · Tailwind · Framer Motion · next-themes · Lucide

## Run
```
npm install
npm run dev     # http://localhost:3000
npm run build
```
## Customize
Everything lives in `data/resume.tsx` (bio, education, skills, projects, achievements, links).
- Add `live` / `source` URLs to a project and its buttons appear automatically.
- Add entries to `work` and the Work Experience section appears.
- Replace `public/avatar.png`, `public/Shobhit_Singh_Resume.pdf`, and images in `public/projects/`.
- Set `url` in `data/resume.tsx` to your final domain (used for SEO/Open Graph).

## Deploy to Vercel
1. Push to GitHub. 2. vercel.com → Add New Project → import the repo. 3. Next.js is auto-detected → Deploy.
Or: `npm i -g vercel && vercel`.
