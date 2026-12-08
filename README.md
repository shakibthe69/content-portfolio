# MD Shakib Ahmed — Creative Media Portfolio

A responsive cinematic portfolio for documentary filmmaking, visualization, promotional video, and performance work.

## Technology

- React + TypeScript
- Vite
- Framer Motion
- Lucide React

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm test
npm run build
npm run preview
```

## Update portfolio content

Edit `src/data.ts` for project titles, descriptions, thumbnails, and Google Drive IDs.

Images are stored in:

- `public/images/profile/`
- `public/images/projects/`

The CV is at `public/MD_Shakib_Ahmed_Creative_CV.pdf`.

## GitHub Pages deployment

1. Create a GitHub repository and push this project to the `main` branch.
2. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the source.
3. The workflow in `.github/workflows/deploy.yml` builds and deploys automatically.

The Vite configuration uses a relative base path so assets work under repository subpaths.
