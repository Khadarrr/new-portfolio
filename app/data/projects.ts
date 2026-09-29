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
    accent: string;
  };
  
  export const projects: Project[] = [
    {
      id: "p1",
      title: "AI Agent",
      description:
        "A 3D page with a interactive AI Chatbot, using Google AI Studio`s API key",
      year: "2026",
      tech: ["NextJS", "TypeScript", "API", "ThreeJS"],
      image: "../projects/AI-agent.png",
      link: "https://ai-portfolio-agent-xi.vercel.app/",
      position: [-6, 2, -9.9],
      rotation: [0, 0, 0],
      size: [3, 2],
      accent: "#7c3aed",
    },
    {
      id: "p2",
      title: "3D Game",
      description:
        "A Walkeble 3D Game, where you see the basics and go true doors and envierments",
      year: "2026",
      tech: ["Next.js", "typscript", "ThreeJS", "Zustand","3D models"],
      image: "../projects/nAndn.png",
      link: "https://n-and-n.vercel.app/",
      position: [0, 2, -9.9],
      rotation: [0, 0, 0],
      size: [3, 2],
      accent: "#06b6d4",
    },
    {
      id: "p3",
      title: "Auction House",
      description:
        "Browser-based sprite editor with layers, animation timeline, and export to PNG spritesheets. Loved by indie devs.",
      year: "2023",
      tech: ["Canvas", "Zustand", "Vite"],
      image: "../projects/auction-house.png",
      link: "https://github.com/you/pixelforge",
      position: [6, 2, -9.9],
      rotation: [0, 0, 0],
      size: [3, 2],
      accent: "#f59e0b",
    },
    {
      id: "p4",
      title: "E-commerce",
      description:
        "Minimal CRM for freelancers: invoices, clients, and time tracking in one beautiful place.",
      year: "2023",
      tech: ["Remix", "SQLite", "Tailwind"],
      image: "../projects/e-com.png",
      link: "https://github.com/you/orbit",
      position: [-9.9, 2, 0],
      rotation: [0, Math.PI / 2, 0],
      size: [3, 2],
      accent: "#ec4899",
    },
    {
      id: "p5",
      title: "Holidaze",
      description:
        "Habit tracker with streaks, mood logging, and a focus timer that gamifies consistency.",
      year: "2023",
      tech: ["React Native", "Expo", "Supabase"],
      image: "../projects/holidaze.png",
      link: "https://github.com/you/cadence",
      position: [9.9, 2, 0],
      rotation: [0, -Math.PI / 2, 0],
      size: [3, 2],
      accent: "#10b981",
    },
  ];