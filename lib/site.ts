/**
 * Site-wide copy and settings. Most of this is placeholder content — edit freely.
 */
export const site = {
  name: "Adela Falcon",
  /** Shown in the footer, the home page corner, the About title and the browser tab. */
  role: "Design & art direction",
  /** The "Discipline" lines in the credits (Home and About). */
  disciplines: ["Design", "Art direction", "Content"],
  year: 2026,
  /** The title card at the top of the home page credits, one entry per line. */
  tagline: ["I dont want no body calling me", "anything but number one"],
  description:
    "Portfolio of Adela Falcon — design and art direction, between sketchbook, studio and screen.",
  email: "hello@example.com",
  url: "https://example.com",
  basedIn: "Zaragoza / Stuttgart",
  adjectives: ["creative", "curious", "thoughtful", "bold", "playful", "empathetic", "confident", "tactile"],
  services: ["Capsule & collection design", "Pattern cutting & toiles", "Textile & print design", "Art direction & styling", "Visual identity"],
  tools: ["Pencil, marker, scissors", "Clo3D", "Illustrator & Photoshop", "Figma", "A very old sewing machine"],
  socials: [
    { label: "Instagram", handle: "@adelafalcon", href: "https://www.instagram.com/adelafalcon/", icon: "instagram" },
    { label: "Behance", handle: "behance.net/685910d8", href: "https://www.behance.net/685910d8", icon: "behance" },
    {
      label: "LinkedIn",
      handle: "Adela Falcón",
      href: "https://www.linkedin.com/in/adela-falcon-a1b15b238/",
      icon: "linkedin",
    },
  ],
} as const;

/** Main menu (top-right corner). The home page is reached through the name, top-left. */
export const nav = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

/** "03 / 09" style counters. */
export function formatCounter(n: number, total: number) {
  const pad = (v: number) => String(v).padStart(2, "0");
  return `${pad(n)} / ${pad(total)}`;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");
