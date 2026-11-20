export type Project = {
  id: string;
  title: string;
  description: string;
  year: string;
  tech: string[];
  image: string;
  link: string;
  position: [number, number, number];
  rotation: [number, number, number];
  size: [number, number];
};

export const projects = [
  {
    id: "p1",
    title: "AI Agent",
    description:
      "A 3D portfolio experience featuring an interactive AI chatbot powered by Google AI Studio.",
    year: "2026",
    tech: ["Next.js", "TypeScript", "Google AI Studio", "Three.js"],
    image: "/projects/AI-agent.png",
    link: "https://ai-portfolio-agent-xi.vercel.app/",
    position: [-6, 2, -9.9],
    rotation: [0, 0, 0],
    size: [3, 2],
  },
  {
    id: "p2",
    title: "3D Game",
    description:
      "An immersive 3D game experience that explores connected rooms, environments, and playful interactions.",
    year: "2026",
    tech: ["Next.js", "TypeScript", "Three.js", "Zustand", "3D models"],
    image: "/projects/nAndn.png",
    link: "https://n-and-n.vercel.app/",
    position: [0, 2, -9.9],
    rotation: [0, 0, 0],
    size: [3, 2],
  },
  {
    id: "p3",
    title: "Auction House",
    description:
      "An interactive auction marketplace with user authentication, real-time bidding, and item listings.",
    year: "2023",
    tech: ["Tailwind CSS", "Zustand", "Vite"],
    image: "/projects/auction-house.png",
    link: "https://auctionsphere.netlify.app/",
    position: [6, 2, -9.9],
    rotation: [0, 0, 0],
    size: [3, 2],
  },
  {
    id: "p4",
    title: "E-commerce",
    description:
      "An online storefront with a persistent, Zustand-powered shopping cart.",
    year: "2023",
    tech: ["Next.js", "Zustand", "Tailwind CSS", "School API"],
    image: "/projects/e-com.png",
    link: "https://e-commerce-orcin-omega.vercel.app/",
    position: [-9.9, 2, 0],
    rotation: [0, Math.PI / 2, 0],
    size: [3, 2],
  },
  {
    id: "p5",
    title: "Moon Phases",
    description:
      "A real-time 3D Moon showing its phase, zodiac sign, and libration for any date.",
    year: "2026",
    tech: ["Next.js", "Three.js", "Astronomy Engine"],
    image: "/projects/Moon3d.png",
    link: "https://moon-phase-3d.vercel.app/",
    position: [9.9, 2, 0],
    rotation: [0, -Math.PI / 2, 0],
    size: [3, 2],
  },
] satisfies Project[];
