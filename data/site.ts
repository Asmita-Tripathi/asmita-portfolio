import type { Stat } from "./types";

export const site = {
  name: "Asmita Tripathi",
  initials: "AT",
  title: "Asmita Tripathi · Software Engineer",
  description:
    "Software Engineer building practical software, AI-powered systems, and data-driven products.",
  tagline:
    "Software Engineer building practical software, AI-powered systems, and data-driven products.",
  focusAreas: ["SDE", "Data Analytics", "AI / ML"],
  email: "tripathiasmita07@gmail.com",
  socials: [
    { label: "GitHub", href: "https://github.com/Asmita-Tripathi" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/asmita-tripathi17/" },
  ],
  photo: { src: "/asmita.jpeg", alt: "Asmita Tripathi" },
};

export const stats: Stat[] = [
  { value: "04", label: "Featured Projects" },
  { value: "02", label: "Professional Roles" },
  { value: "8.31", label: "CGPA / 10" },
  { value: "01", label: "Research Publication" },
];

export const about = {
  heading: { lead: "I like building things that are", accent: "actually useful." },
  paragraphs: [
    "I enjoy turning real-world problems into practical digital solutions. My work spans software development, data analytics, and AI/ML, allowing me to approach problems from both a technical and analytical perspective.",
    "From building full-stack applications and RAG-based AI systems to analyzing data and creating dashboards, I enjoy taking an idea from understanding the problem to building and improving the final solution.",
  ],
  pillars: [
    { title: "Build", text: "Create practical software solutions" },
    { title: "Analyze", text: "Turn data into useful insights" },
    { title: "Improve", text: "Refine ideas through iteration" },
  ],
};

export const contact = {
  heading: { lead: "Let's build something", accent: "useful." },
  text: "Open to software engineering and data-focused opportunities, with a growing interest in building practical AI-powered solutions.",
};
