# Prashanvi Tech

A React + Vite website for Prashanvi Tech, a software development firm.

## Local preview

```sh
npm install
npm run dev
```

The terminal prints the local URL. The homepage features three client projects; `/work` contains the complete portfolio with category filters. Vercel rewrites support direct visits to `/work`.

## Design and interaction

- The animated digital core is a local canvas drawing, with pointer response, pause/resume and a static reduced-motion version. It skips drawing when offscreen or the tab is hidden.
- Page sections reveal as they enter view. System reduced-motion preferences are respected.
- Products use keyboard-accessible tabs. Project details use a native modal dialog with Escape handling and focus restoration.
- Shared project content lives in `src/data/projects.js`; styles live in `src/index.css`.

## Contact form

The form submits to the Vercel function at `/api/send-email`. Plain Vite serves the frontend only; live email delivery requires the Vercel environment and Resend configuration described in [EMAIL_SETUP.md](EMAIL_SETUP.md). Never commit environment files or API keys.

## Checks

```sh
npm run build
npm run lint
```

The redesign was also checked in headless Chrome at desktop and 390px mobile sizes for navigation, filtering, dialogs, product tabs, motion preferences, horizontal overflow and contact validation. Contact success was verified with a mocked response; no real email was sent during browser checks.
