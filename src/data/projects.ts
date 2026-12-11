export type Project = {
  name: string;
  href: string;
  description: string;
  icon?: string;
};

export const projects: Project[] = [
  {
    name: "ferno",
    href: "https://useferno.com",
    description: "product analytics for finding problems and patterns.",
    icon: "/images/ferno-icon-512.png",
  },
  {
    name: "sonar",
    href: "https://sonar.ng",
    description: "real-time community safety alerts.",
  },
  {
    name: "scholic",
    href: "https://scholic.com",
    description: "social annotation for highlights and discussion.",
  },
  {
    name: "pico",
    href: "https://github.com/sijirama/pico",
    description: "a tiny C ML framework built from scratch to learn autograd.",
  },
];

export const projectMarks: Record<string, { background: string; color: string }> = {
  pico: { background: "#dff4ff", color: "#16749b" },
  scholic: { background: "#e1efff", color: "#2667a8" },
  sonar: { background: "#dff7ef", color: "#14795b" },
  ferno: { background: "#ffe4d7", color: "#a74922" },
};
