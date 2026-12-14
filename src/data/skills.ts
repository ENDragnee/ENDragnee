export interface Skill {
  name: string;
  /** File name in public/icons (fetched with the design kit's icons.mjs). */
  icon: string;
  /** Black marks that need inverting on the dark theme. */
  ink?: boolean;
}

export interface SkillCategory {
  title: string;
  skills: Skill[];
}

export const skillData: SkillCategory[] = [
  {
    title: "Web development",
    skills: [
      { name: "TypeScript", icon: "typescript" },
      { name: "Next.js", icon: "nextjs", ink: true },
      { name: "NestJS", icon: "nestjs" },
      { name: "Astro", icon: "astro" },
      { name: "React", icon: "react" },
      { name: "Node.js", icon: "nodejs" },
      { name: "GraphQL", icon: "graphql" },
      { name: "Prisma", icon: "prisma", ink: true },
      { name: "Tailwind CSS", icon: "tailwindcss" },
    ],
  },
  {
    title: "Databases",
    skills: [
      { name: "PostgreSQL", icon: "postgres" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "MySQL / MariaDB", icon: "mariadb" },
      { name: "SQLite", icon: "sqlite" },
    ],
  },
  {
    title: "Linux, systems and DevOps",
    skills: [
      { name: "NixOS", icon: "nixos" },
      { name: "Arch Linux", icon: "archlinux" },
      { name: "Debian / Ubuntu", icon: "debian" },
      { name: "Fedora / RHEL", icon: "fedora" },
      { name: "Docker", icon: "docker" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "NGINX", icon: "nginx" },
      { name: "Bash", icon: "bash" },
      { name: "C", icon: "c" },
    ],
  },
];
