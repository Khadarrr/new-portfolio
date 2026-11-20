# Khadar Hashi — Interactive Portfolio

A walkable, 3D gallery of selected web, AI, and creative-development projects. Built with Next.js, React Three Fiber, Three.js, and Zustand.

## Run locally

Requires Node.js and npm. Install dependencies, then start the dev server:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is in use, Next.js will select another available port and print its URL.

## Controls

- **Desktop:** Enter the gallery, move with **WASD** or arrow keys, look with the mouse, and press **Esc** to pause.
- **Touch devices:** Use the on-screen joystick to move, drag on the scene to look, and tap a painting to open its details.

## Project structure

- `app/data/projects.ts` contains the project descriptions, links, artwork, and gallery placement.
- `public/projects/` contains the project screenshots and portrait.
- `app/components/` contains the gallery scene and interface.

## Quality checks

```bash
npm run lint
npm run build
```

Deploy the production build on any platform that supports Next.js, including Vercel.
