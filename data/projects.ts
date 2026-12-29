import type { Project } from "./types";

export const projects: Project[] = [
  {
    number: "01",
    title: "Prep-Wise",
    category: "AI • Full Stack",
    description:
      "AI-powered academic assistant that combines OCR, semantic retrieval, RAG, and question-paper generation to make exam preparation faster and more accessible.",
    metrics: [
      "80–85% of questions at the requested Bloom level",
      "AI judge matched human grading on 24 of 26 questions",
      "6.6% median OCR character error, vs 18.4% for Tesseract",
    ],
    tags: ["Next.js", "FastAPI", "PostgreSQL", "Qdrant", "Python", "Nemotron OCR", "Nemotron LLM", "RAG", "REST APIs"],
    link: { href: "https://prepwise-opal-three.vercel.app", label: "Live demo" },
  },
  {
    number: "02",
    title: "Supply Chain Analytics",
    category: "Data Analytics",
    description:
      "End-to-end analytics solution using Python, SQL, and Power BI to analyze sales, profitability, customer behavior, and delivery performance and turn large datasets into actionable insights.",
    metrics: ["180K+ records analyzed", "EDA with Python & Pandas", "Interactive Power BI dashboard"],
    tags: ["Python", "Pandas", "MySQL", "Power BI", "Data Analysis", "Data Visualization", "Excel"],
    link: { href: "https://github.com/Asmita-Tripathi/Supply-Chain-Analytics", label: "GitHub" },
  },
  {
    number: "03",
    title: "Synthetic Satellite Imagery",
    category: "AI • Computer Vision",
    description:
      "GAN-based deep learning project focused on generating synthetic satellite imagery for deforestation monitoring using a curated Planet dataset and image-generation techniques.",
    metrics: ["3,000-image Planet dataset", "64×64 image generation", "5,000 training epochs"],
    tags: ["Python", "TensorFlow", "GANs", "OpenCV", "NumPy", "Jupyter", "Computer Vision"],
    link: { href: "https://github.com/Asmita-Tripathi/GAN-Model-for-Deforestation-Detection", label: "GitHub" },
  },
  {
    number: "04",
    title: "LifeStream",
    category: "Mobile Application",
    description:
      "Flutter-based blood donation application designed to connect donors with people who need blood through a simple and accessible mobile experience.",
    metrics: ["5+ application screens", "Firebase authentication", "Real-time data synchronization"],
    tags: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "Android Studio"],
    link: { href: "https://github.com/Asmita-Tripathi/blood-donation-app", label: "GitHub" },
  },
];
