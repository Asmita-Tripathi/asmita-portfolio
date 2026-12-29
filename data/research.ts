import type { Certification, Publication } from "./types";

export const publication: Publication = {
  title: "Prep-Wise: Smarter Prep with Every Paper",
  venue: "IRAJ International Conference Proceedings",
  date: "29 Mar 2026",
  description:
    "Co-authored research on an AI-powered academic assistant designed to improve exam preparation through intelligent content retrieval, question-paper generation, and academic resource management using OCR, semantic retrieval, RAG, and vector databases.",
  authors: ["Asmita Tripathi", "Chaitanya Gupta", "Dr. Rajni Sehgal Kaushik"],
  topics: ["AI", "RAG", "OCR", "Semantic Retrieval"],
  stats: [
    { value: "45%", label: "fewer false positives" },
    { value: "71%", label: "question-generation usability" },
    { value: "2026", label: "published research" },
  ],
  paperHref: "/Prep-Wise-Paper.pdf",
};

export const certification: Certification = {
  title: "Fundamentals of Deep Learning",
  issuer: "NVIDIA",
  date: "March 6, 2025",
  year: "2025",
  description:
    "Certificate of Competency awarded by NVIDIA for demonstrating competence in the completion of Fundamentals of Deep Learning.",
  href: "/certificate/NVIDIA-Certificate.pdf",
};
