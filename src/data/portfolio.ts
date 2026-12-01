export interface Profile {
  name: string;
  title: string;
  about: string[];
}

export interface Project {
  title: string;
  description: string;
  link: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const profile = {
  name: "Nicolas Milliard",
  title: "Senior Full Stack Engineer",
  about: [
    "I'm a software engineer with ten years of experience and deep expertise in frontend engineering.",
    "I build products end to end, from user interfaces and frontend architecture to backend services, databases, and infrastructure.",
  ],
} satisfies Profile;

export const projects = [
  {
    title: "Gestik",
    description: "Visual component library for representing user interactions.",
    link: "https://nicolasmilliard.github.io/gestik/",
  },
  {
    title: "YouTube Essentials",
    description: "Browser extension for customizing the YouTube interface.",
    link: "https://github.com/NicolasMilliard/youtube-essentials",
  },
  {
    title: "3bio",
    description:
      "Decentralized alternative to link-in-bio platforms, built on Web3 technologies.",
    link: "https://3bio.social/",
  },
  {
    title: "Dunderlines",
    description:
      "Interactive visualization of words spoken by The Office characters.",
    link: "https://nicolasmilliard.github.io/dunderlines/",
  },
  {
    title: "Statecraft",
    description:
      "In-progress visual workspace linking user flows to frontend code.",
    link: "https://github.com/NicolasMilliard/statecraft",
  },
] satisfies Project[];

export const links = [
  { label: "GitHub", href: "https://github.com/nicolasmilliard" },
  { label: "X/Twitter", href: "https://x.com/NicolasMilliard" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/nicolas-milliard/" },
] satisfies SocialLink[];
