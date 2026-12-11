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
    description: "agentic product analytics for finding problems and patterns across your users and product.",
    icon: "/images/ferno-icon-512.png",
  },
  {
    name: "sonar",
    href: "https://sonar.ng",
    description: "real-time community safety alerts and emergency reporting for local communities.",
  },
  {
    name: "scholic",
    href: "https://scholic.com",
    description: "social annotation for highlighting pages and starting threaded discussions with others.",
  },
  {
    name: "pico",
    href: "https://github.com/sijirama/pico",
    description: "a tiny ML framework in C, built from scratch to understand tensors and reverse-mode autograd.",
  },
];

export const projectMarks: Record<string, { background: string; color: string }> = {
  pico: { background: "#dff4ff", color: "#16749b" },
  scholic: { background: "#e1efff", color: "#2667a8" },
  sonar: { background: "#dff7ef", color: "#14795b" },
  ferno: { background: "#ffe4d7", color: "#a74922" },
};
