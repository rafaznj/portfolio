import termoCloneLogo from "../../assets/images/projects/termo-clone-logo.svg";
import termoCloneDark from "../../assets/images/projects/dark-theme/termo-clone.gif";
import termoCloneLight from "../../assets/images/projects/light-theme/termo-clone.gif";

import ticksyLogo from "../../assets/images/projects/ticksy-logo.svg";
import ticksyDark from "../../assets/images/projects/dark-theme/ticksy.gif";
import ticksyLight from "../../assets/images/projects/light-theme/ticksy.gif";

export const projects = [
  {
    id: "ticksy",
    logo: ticksyLogo,
    lightImage: ticksyLight,
    darkImage: ticksyDark,
    stack: [
      "React",
      "Tailwind CSS",
      "TypeScript",
      "TanStack",
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
      "Jest",
    ],
    demoUrl: "https://ticksy.rafaelsena.dev",
    repoUrl: "https://github.com/rafaznj/ticksy",
  },
  {
    id: "termo-clone",
    logo: termoCloneLogo,
    lightImage: termoCloneLight,
    darkImage: termoCloneDark,
    stack: ["React", "JavaScript", "Tailwind CSS"],
    demoUrl: "https://termo-clone.rafaelsena.dev",
    repoUrl: "https://github.com/rafaznj/termo-clone",
  },
] as const;

export const stackDotFallback = "bg-zinc-400 dark:bg-zinc-500";

export const stackDots: Record<string, string> = {
  React: "bg-sky-500",
  TypeScript: "bg-blue-600",
  NestJS: "bg-red-600",
  PostgreSQL: "bg-indigo-500",
  "Tailwind CSS": "bg-teal-500",
  TanStack: "bg-amber-500",
  "Drizzle ORM": "bg-lime-400",
  JavaScript: "bg-yellow-500",
  "Node.js": "bg-green-600",
  Jest: "bg-pink-500",
};
