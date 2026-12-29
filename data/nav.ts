/** Menu links. `sections` lists every page section that should highlight this link. */
export const navLinks = [
  { id: "work", label: "Projects", sections: ["work"] },
  { id: "experience", label: "Experience", sections: ["experience"] },
  { id: "skills", label: "Skills", sections: ["skills"] },
  { id: "research", label: "Research", sections: ["research", "certification"] },
  { id: "contact", label: "Contact", sections: ["contact"] },
] as const;
