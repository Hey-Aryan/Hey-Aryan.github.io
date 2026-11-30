# hey-aryan.github.io

Personal portfolio of Aryan Karande — AI Engineer (speech, vision, multimodal, deepfake forensics).

Live: https://hey-aryan.github.io

Built with React, TypeScript, Vite, Tailwind CSS v4 and Framer Motion, following the Composio-inspired `DESIGN.md` (warm palette, alternating dark and light sections). Résumé content (experience, skills, publications, certifications, leadership) lives in `src/data.ts`; the hero, About, Projects and Education copy is in `src/Hero.tsx` and `src/App.tsx`.

```bash
npm install
npm run dev      # local dev server
npm run build    # production build into dist/
```

Pushing to `main` builds and deploys via `.github/workflows/deploy.yml`.
