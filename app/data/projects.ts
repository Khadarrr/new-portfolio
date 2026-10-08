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
  
  export const projects: Project[] = [
    {
      id: "p1",
      title: "AI Agent",
      description:
        "A 3D page with a interactive AI Chatbot, using Google AI Studio`s API key",
      year: "2026",
      tech: ["NextJS", "TypeScript", "Google AI Studio", "ThreeJS"],
      image: "../projects/AI-agent.png",
      link: "https://ai-portfolio-agent-xi.vercel.app/",
      position: [-6, 2, -9.9],
      rotation: [0, 0, 0],
      size: [3, 2],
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

    },
    {
      id: "p3",
      title: "Auction House",
      description:
        "Interactive auction marketplace featuring user authentication, real-time bidding, and item listing capabilities.",
      year: "2023",
      tech: ["Tailwind", "Zustand", "Vite"],
      image: "../projects/auction-house.png",
      link: "https://auctionsphere.netlify.app/",
      position: [6, 2, -9.9],
      rotation: [0, 0, 0],
      size: [3, 2],
    },
    {
      id: "p4",
      title: "E-commerce",
      description:
        "e-commerce platform with Zustand state management for the shopping cart",
      year: "2023",
      tech: ["Nextjs", "Zustand", "Tailwind", "Vercel", "School API"],
      image: "../projects/e-com.png",
      link: "https://e-commerce-orcin-omega.vercel.app/",
      position: [-9.9, 2, 0],
      rotation: [0, Math.PI / 2, 0],
      size: [3, 2],
    },
    {
      id: "p5",
      title: "Moon Phases",
      description:
        "A real-time 3D Moon that shows the actual phase, zodiac sign, and libration for any date",
      year: "2026",
      tech: ["Nextjs", "Vercel", "ThreeJS", "Astronomy-engine"],
      image: "../projects/Moon3d.png",
      link: "https://moon-phase-3d.vercel.app/",
      position: [9.9, 2, 0],
      rotation: [0, -Math.PI / 2, 0],
      size: [3, 2],
    },
  ];