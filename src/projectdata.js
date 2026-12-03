import homePage from "./assets/homepgofres.png";
import menuPage from "./assets/menupgofres.png";
import sharbat1 from "./assets/sharbat1.png";
import homePage2 from "./assets/homepgofres2.png";

export const projects = [
  {
    id: 1,
    title: "Via Ganatelle",
    // short text, used by the homepage card
    description: "A European fine-dining website with an AR menu.",
    // long text, used by the Projects page (one string per paragraph)
    details: [
      "A modern website for a European fine-dining restaurant, built to feel as refined as the experience itself. It covers the full story: the atmosphere, the menu, reservations and contact details.",
      "The standout feature is the AR menu. Guests can preview dishes as 3D models before ordering, which turns a normal menu into something memorable.",
    ],
    highlights: [
      "AR menu with 3D dish previews",
      "Fully responsive, mobile-first layout",
      "Elegant light theme with serif typography",
    ],
    image: homePage, // first image, still used by the homepage card
    images: [homePage, menuPage], // slider images (add or replace as you like)
    tags: ["Augmented Reality", "3D Modeling", "React", "MERN Stack"],
    liveUrl: "https://ar-menu-azure-chi.vercel.app",
    githubUrl: "https://github.com/zain28qureshi/AR-Menu",
  },
  {
    id: 2,
    title: "restaurant website",
    description: "A Pakistani restaurant website with a modern design.",
    details: [
      "A bold, modern website for a Pakistani restaurant, built to show off traditional food in a way that makes people hungry before they even visit.",
      "The layout keeps the important things up front: what they serve, where they are and how to get in touch, so a customer can decide in seconds.",
    ],
    highlights: [
      "Bold red and warm-tone visual identity",
      "Clear sections for menu, about and contact",
      "Fast and fully responsive",
    ],
    image: homePage2,
    images: [homePage2], // add your 2nd screenshot here, e.g. [sharbat1, sharbat2]
    tags: ["React", "CSS Modules"],
    liveUrl: "",
    githubUrl: "",
  },
];