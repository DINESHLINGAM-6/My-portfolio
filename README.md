# Dineshlingam — Editorial Neo-Brutalist Portfolio

Inspired by the layout architecture, Swiss-brutalist grid framing, typography hierarchy (`Gasoek One` + `Alumni Sans`), hanging lanyard skill rail, 3D perspective stage, and Cobalt/Gold dual-mode aesthetic of `daveholloway.uk` — built strictly with **Dineshlingam's** own content, vector artwork, and projects.

> Note: `https://github.com/morluto/rea.git` (**REA — Reverse Engineer Anything**) was cloned to `D:\rea-repo` to inspect its workflow. This portfolio was cleanly engineered from scratch in React, TypeScript, Vite, and Tailwind CSS v4.

## Run Locally

```bash
cd D:\dineshlingam-editorial-portfolio
npm run dev
```

## Edit Your Placeholders

Update [`src/data/portfolio.ts`](src/data/portfolio.ts):

- `graduationYear`: `[YEAR]`
- `cgpa`: `[CGPA]`
- `email`: `[EMAIL]`
- `linkedinUrl`: `[LINKEDIN URL]`
- Each project's `role`: `[YOUR CONTRIBUTION]`
- Live URLs marked `[URL]` on **Blockchain Food Trace** and **Pulmo-Track**
- `EXPERIENCES`: `[ADD]` (stays hidden until you add an entry)

## Swap Portrait & Screenshots

- Click **Upload Your Photo / 3D Character** directly in the hero to preview your own photo or 3D character render immediately (or save permanently to `public/avatar.png` and set `avatarPath: '/avatar.png'`).
- Drop project screenshots in `public/screenshots/` (`stablepay.png`, `food-trace.png`, `pulmo-track.png`, `autopod.png`, `flower-hook.png`) to replace the built-in vector graphics.
- Replace `public/Dineshlingam-Resume.pdf` with your actual resume PDF.
