# Roselyn Portfolio

A responsive personal portfolio built with React, Vite, and plain CSS. The visual style uses soft lavender/purple colors, glass-like surfaces, and a mobile-friendly layout.

## Requirements
- Node.js 18 or newer (LTS recommended)
- npm (included with Node.js)

## Install and run
1. Extract the ZIP file.
2. Open the extracted `roselyn-portfolio` folder in VS Code.
3. Open the VS Code terminal in that folder.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local address printed in the terminal (usually http://localhost:5173).

## Build for deployment

```bash
npm run build
npm run preview
```

The production-ready files are generated in `dist/`.

## Personalize before publishing
Search the project for these placeholders and replace them:
- `your.email@example.com` — your real professional email
- `https://github.com/` — your GitHub profile and project repository URLs
- `https://linkedin.com/` — your LinkedIn profile URL
- Sample project descriptions in `src/data/projects.js` — replace with projects you have actually completed

The project cards are clearly intended as starter examples. Do not present sample concepts as completed client work. Add screenshots and live demo links when your projects are ready.

## Project structure

```text
roselyn-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ProjectCard.jsx
│   │   └── SectionHeading.jsx
│   ├── data/
│   │   └── projects.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```
