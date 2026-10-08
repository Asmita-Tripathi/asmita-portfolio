"use client";

import { useState } from "react";
import Image from "next/image";
const projects = [
  {
    number: "01",
    title: "Prep-Wise",
    category: "AI • FULL STACK",
    description:
      "AI-powered academic assistant that combines OCR, semantic retrieval, RAG, and question-paper generation to make exam preparation faster and more accessible.",
    metrics: [
      "5,000+ questions processed",
      "95%+ OCR accuracy",
      "71% immediate usability",
    ],
    tags: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "Qdrant",
      "Python",
      "Tesseract OCR",
      "LLaMA 3.2",
      "RAG",
      "REST APIs",
    ],
    link: "https://prepwise-opal-three.vercel.app",
  },

  {
    number: "02",
    title: "Supply Chain Analytics",
    category: "DATA ANALYTICS",
    description:
      "End-to-end analytics solution using Python, SQL, and Power BI to analyze sales, profitability, customer behavior, and delivery performance and turn large datasets into actionable insights.",
    metrics: [
      "180K+ records analyzed",
      "EDA with Python & Pandas",
      "Interactive Power BI dashboard",
    ],
    tags: [
      "Python",
      "Pandas",
      "MySQL",
      "Power BI",
      "Data Analysis",
      "Data Visualization",
      "Excel",
    ],
    link: "https://github.com/Asmita-Tripathi/Supply-Chain-Analytics",
  },

  {
    number: "03",
    title: "Synthetic Satellite Imagery",
    category: "AI • COMPUTER VISION",
    description:
      "GAN-based deep learning project focused on generating synthetic satellite imagery for deforestation monitoring using a curated Planet dataset and image-generation techniques.",
    metrics: [
      "3,000-image Planet dataset",
      "64×64 image generation",
      "5,000 training epochs",
    ],
    tags: [
      "Python",
      "TensorFlow",
      "GANs",
      "OpenCV",
      "NumPy",
      "Jupyter",
      "Computer Vision",
    ],
    link: "https://github.com/Asmita-Tripathi/GAN-Model-for-Deforestation-Detection",
  },

  {
    number: "04",
    title: "LifeStream",
    category: "MOBILE APPLICATION",
    description:
      "Flutter-based blood donation application designed to connect donors with people who need blood through a simple and accessible mobile experience.",
    metrics: [
      "5+ application screens",
      "Firebase authentication",
      "Real-time data synchronization",
    ],
    tags: [
      "Flutter",
      "Dart",
      "Firebase",
      "Cloud Firestore",
      "Android Studio",
    ],
    link: "https://github.com/Asmita-Tripathi/blood-donation-app",
  },
];

const skills = {
  "Software Engineering": [
    "C++",
    "Python",
    "JavaScript",
    "TypeScript",
    "React",
    "Next.js",
    "Node.js",
    "Express.js",
    "REST APIs",
  ],
  "Data & Analytics": [
    "SQL",
    "Python",
    "Pandas",
    "NumPy",
    "Power BI",
    "MySQL",
    "PostgreSQL",
    "Data Visualization",
  ],
  "AI & Machine Learning": [
    "TensorFlow",
    "Scikit-learn",
    "RAG",
    "Generative AI",
    "NLP",
    "Computer Vision",
    "OCR",
    "Qdrant",
  ],
  Tools: [
    "Git",
    "GitHub",
    "VS Code",
    "Jupyter Notebook",
    "Flutter",
  ],
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<string | null>(null);

  return (
    <main className="min-h-screen bg-[#f5f7fa] text-[#101828]">

      {/* ================= NAVBAR ================= */}

      <nav className="fixed left-0 top-0 z-50 w-full border-b border-black/5 bg-[#f5f7fa]/90 px-6 py-5 backdrop-blur-xl md:px-10">
        <div className="mx-auto flex max-w-7xl items-center justify-between">

          <a
            href="#home"
            className="text-sm font-bold tracking-[0.22em]"
          >
            AT.
          </a>

          <div className="hidden items-center gap-9 text-sm md:flex">
            <a href="#work" className="nav-link">Work</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#experience" className="nav-link">Experience</a>
            <a href="#skills" className="nav-link">Skills</a>
            <a href="#contact" className="nav-link">Contact</a>
          </div>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full border border-black/10 px-4 py-2 text-xs md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-menu md:hidden">
            <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>Experience</a>
            <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          </div>
        )}
      </nav>


      {/* ================= HERO ================= */}

      <section
        id="home"
        className="hero-section relative flex min-h-screen items-center overflow-hidden px-6 pt-24 md:px-10"
      >
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />

        <div className="relative z-10 mx-auto w-full max-w-7xl">

          <div className="fade-up mb-8 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-[#475467]">
            <span className="status-dot" />
            Open to opportunities
          </div>

          <h1 className="fade-up-delay-1 max-w-6xl text-[19vw] font-semibold leading-[0.78] tracking-[-0.09em] md:text-[12vw]">
            Asmita
            <br />
            <span className="gradient-text ml-[7vw]">
              Tripathi.
            </span>
          </h1>

          <div className="mt-12 grid gap-10 md:grid-cols-12 md:items-end">

            <div className="md:col-span-7">
              <p className="fade-up-delay-2 max-w-2xl text-xl leading-relaxed text-[#475467] md:text-2xl">
                Software Engineer building practical software,
                AI-powered systems, and data-driven products.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <span className="hero-tag">SDE</span>
                <span className="hero-tag">Data Analytics</span>
                <span className="hero-tag">AI / ML</span>
              </div>
            </div>

            <div className="fade-up-delay-3 flex flex-col gap-4 md:col-span-4 md:col-start-9">

              <a
                href="#work"
                className="action-link group"
              >
                <span>Explore my work</span>
                <span className="arrow">↗</span>
              </a>

              <a
                href="#contact"
                className="action-link group"
              >
                <span>Let's connect</span>
                <span className="arrow">→</span>
              </a>

            </div>

          </div>

          <div className="mt-20 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#344054]">
            <span>Scroll to explore</span>
            <span className="animate-bounce">↓</span>
          </div>

        </div>
      </section>


      {/* ================= STATS ================= */}

      <section className="border-y border-black/10 bg-white px-6 py-10 md:px-10">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 md:grid-cols-4">

          <div className="stat-item">
            <p className="stat-number">04</p>
            <p className="stat-label">Featured Projects</p>
          </div>

          <div className="stat-item">
            <p className="stat-number">02</p>
            <p className="stat-label">Professional Roles</p>
          </div>

          <div className="stat-item">
            <p className="stat-number">8.31</p>
            <p className="stat-label">CGPA / 10</p>
          </div>

         <div className="stat-item">
  <p className="stat-number">01</p>
  <p className="stat-label">Research Publication</p>
</div>

        </div>
      </section>


      {/* ================= ABOUT ================= */}

     <section
  id="about"
  className="px-6 py-28 md:px-10 md:py-40"
>
  <div className="mx-auto grid max-w-7xl items-center gap-16 md:grid-cols-12">

    {/* PHOTO */}
    <div className="md:col-span-4">

      <p className="section-label">
        About me
      </p>

      <div className="mt-8 photo-wrap">
        <Image
          src="/asmita.jpeg"
          alt="Asmita Tripathi"
          width={500}
          height={500}
          priority
          className="profile-photo"
        />
      </div>

    </div>

    {/* CONTENT */}
    <div className="md:col-span-7 md:col-start-6">

      <h2 className="section-heading">
        I like building things that are
        <span className="gradient-text"> actually useful.</span>
      </h2>

      <p className="body-copy mt-8">
        I enjoy turning real-world problems into practical digital
        solutions. My work spans software development, data analytics,
        and AI/ML, allowing me to approach problems from both a
        technical and analytical perspective.
      </p>

      <p className="body-copy mt-5">
        From building full-stack applications and RAG-based AI systems
        to analyzing data and creating dashboards, I enjoy taking an
        idea from understanding the problem to building and improving
        the final solution.
      </p>

      {/* MINI CARDS */}
      <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="mini-card">
          <span>01</span>
          <p>Build</p>
          <small>
            Create practical software solutions
          </small>
        </div>

        <div className="mini-card">
          <span>02</span>
          <p>Analyze</p>
          <small>
            Turn data into useful insights
          </small>
        </div>

        <div className="mini-card">
          <span>03</span>
          <p>Improve</p>
          <small>
            Refine ideas through iteration
          </small>
        </div>

      </div>

    </div>

  </div>
</section>


      {/* ================= PROJECTS ================= */}

 <section
  id="work"
  className="dark-section px-6 py-28 md:px-10 md:py-36"
>
  <div className="mx-auto max-w-7xl">

    {/* HEADER */}
    <div className="mb-14 border-b border-white/10 pb-8">
      <p className="dark-label">
        Projects
      </p>

      <h2 className="dark-heading mt-3">
        Projects
      </h2>
    </div>

    {/* PROJECTS */}
    <div>
      {projects.map((project) => {
        const isOpen = activeProject === project.number;

        return (
          <article
            key={project.number}
            className={`project-card ${
              isOpen ? "project-open" : ""
            }`}
            onClick={() =>
              setActiveProject(isOpen ? null : project.number)
            }
          >

            {/* MAIN CARD */}
            <div className="grid gap-6 md:grid-cols-12 md:items-center">

              {/* NUMBER */}
              <div className="md:col-span-1">
                <span className="project-number">
                  {project.number}
                </span>
              </div>

              {/* TITLE */}
              <div className="md:col-span-5">

                <p className="project-category">
                  {project.category}
                </p>

                <h3 className="project-title">
                  {project.title}
                </h3>

              </div>

              {/* DESCRIPTION */}
             <div className="md:col-span-5">

  <p className="project-description">
    {project.description}
  </p>

  <div className="mt-5 flex flex-wrap gap-2">
    {project.tags.map((tag) => (
      <span
        key={tag}
        className="project-tag"
      >
        {tag}
      </span>
    ))}
  </div>

  <div className="mt-6 flex flex-wrap gap-3">
    <a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      onClick={(e) => e.stopPropagation()}
      className="project-link"
    >
      {project.category.includes("AI") &&
      project.title === "Prep-Wise"
        ? "Live Demo"
        : "GitHub"}
      <span>↗</span>
    </a>
  </div>

</div>

              {/* OPEN / CLOSE */}
              <div className="flex items-center justify-end md:col-span-1">
                <span className="project-plus">
                  {isOpen ? "−" : "+"}
                </span>
              </div>

            </div>

            {/* EXPANDED DETAILS */}
            {isOpen && (
              <div className="project-details">

                {/* METRICS */}
                <div className="grid gap-4 sm:grid-cols-3">

                  {project.metrics.map((metric) => (
                    <div
                      key={metric}
                      className="metric-card"
                    >
                      <span className="metric-arrow">
                        ↳
                      </span>

                      <span>
                        {metric}
                      </span>
                    </div>
                  ))}

                </div>

                {/* LINK */}
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="view-project"
                  >
                    View project
                    <span>↗</span>
                  </a>
                )}

              </div>
            )}

          </article>
        );
      })}
    </div>

  </div>
</section>


      {/* ================= EXPERIENCE ================= */}

     <section
  id="experience"
  className="px-6 py-28 md:px-10 md:py-36"
>
  <div className="mx-auto max-w-7xl">

    {/* HEADER */}
    <div className="mb-14 border-b border-black/10 pb-8">
      <p className="section-label">
        Experience
      </p>

      <h2 className="section-heading mt-4">
        Experience
      </h2>
    </div>

    {/* EXPERIENCE */}
    <div className="experience-list">

      {/* NTPC */}
      <details className="experience-card" open>

        <summary className="experience-summary">

          <div className="flex items-start gap-5">

            <span className="experience-number">
              01
            </span>

            <div>
              <h3 className="experience-company">
                NTPC Limited
              </h3>

              <p className="experience-role">
                SDE Intern
              </p>
            </div>

          </div>

          <div className="text-right">
            <p className="experience-date">
              May 2025 — Jul 2025
            </p>

            <span className="experience-toggle">
              +
            </span>
          </div>

        </summary>

        <div className="experience-content">

          {/* TOOLS FIRST */}
          <div className="experience-stack">
            <span>React</span>
            <span>Node.js</span>
            <span>Express.js</span>
            <span>MySQL</span>
            <span>JavaScript</span>
          </div>

          <p>
            Engineered a responsive preventive maintenance web
            application with dynamic forms, dashboards, and
            database-backed workflows for NTPC Farakka.
          </p>

          <p>
            Digitized maintenance reporting workflows into MySQL
            and developed responsive dashboards and dynamic forms
            to streamline data entry and reporting.
          </p>

          <div className="experience-points">

          

            <span>
              <b>5+</b>
              dynamic forms and dashboards
            </span>

            <span>
              <b>100+</b>
              user inputs tested
            </span>

          </div>

        </div>

      </details>


      {/* REAL TIME DATA SERVICES */}
      <details className="experience-card">

        <summary className="experience-summary">

          <div className="flex items-start gap-5">

            <span className="experience-number">
              02
            </span>

            <div>
              <h3 className="experience-company">
                Real Time Data Services
              </h3>

              <p className="experience-role">
                Cloud Consultant Intern
              </p>
            </div>

          </div>

          <div className="text-right">
            <p className="experience-date">
              Nov 2025 — Feb 2026
            </p>

            <span className="experience-toggle">
              +
            </span>
          </div>

        </summary>

        <div className="experience-content">

          {/* TOOLS FIRST */}
          <div className="experience-stack">
            <span>Cloud Solutions</span>
            <span>CRM</span>
            <span>Market Research</span>
            <span>Requirements Gathering</span>
            <span>Business Process Documentation</span>
          </div>

          <p>
            Supported the configuration and customization of
            cloud accounting solutions based on client
            requirements and business workflows.
          </p>

          <p>
            Worked with CRM data cleaning, market research,
            product adoption activities, testing, and business
            process documentation.
          </p>

        </div>

      </details>

    </div>

    <p className="mt-8 text-sm text-slate-500">
      Click any role to expand / collapse.
    </p>

  </div>
</section>


      {/* ================= SKILLS ================= */}

     <section
  id="skills"
  className="skills-section px-6 py-28 md:px-10 md:py-36"
>
  <div className="mx-auto max-w-7xl">

    {/* HEADER */}
    <div className="mb-14 border-b border-black/10 pb-8">
      <p className="section-label">
        Toolkit
      </p>

      <h2 className="section-heading mt-4 max-w-3xl">
        Technologies I use to build,
        analyze, and improve.
      </h2>
    </div>

    {/* SKILL GROUPS */}
    <div className="grid gap-5 md:grid-cols-2">

      {Object.entries(skills).map(([category, items]) => (

        <div
          key={category}
          className="skill-group"
        >

          <div className="skill-group-header">

            <h3>
              {category}
            </h3>

            <span>
              {String(items.length).padStart(2, "0")}
            </span>

          </div>

          <div className="skill-pills">

            {items.map((skill) => (
              <span
                key={skill}
                className="skill-pill"
              >
                {skill}
              </span>
            ))}

          </div>

        </div>

      ))}

    </div>

  </div>
</section>


      {/* ================= PUBLICATION ================= */}

     <section
  id="research"
  className="research-section px-6 py-28 md:px-10 md:py-36"
>
  <div className="mx-auto max-w-7xl">

    <div className="mb-14">
      <p className="research-label">
        Research
      </p>

      <h2 className="research-heading">
        Published Work
      </h2>
    </div>

    <article className="publication-card">

      <div className="publication-top">

        <div>
          <span className="blue-badge">
            PUBLICATION
          </span>

          <span className="publication-date">
            29 MAR 2026
          </span>
        </div>

        <span className="publication-venue">
          IRAJ International Conference Proceedings
        </span>

      </div>

      <div className="publication-main">

        <div className="publication-title-wrap">

          <p className="publication-kicker">
            Research Publication
          </p>

          <h3>
            Prep-Wise: Smarter Prep with Every Paper
          </h3>

          <p className="publication-description">
            Co-authored research on an AI-powered academic assistant
            designed to improve exam preparation through intelligent
            content retrieval, question-paper generation, and
            academic resource management using OCR, semantic
            retrieval, RAG, and vector databases.
          </p>

        </div>

        <div className="publication-metrics">

          <div className="publication-stat">
            <strong>45%</strong>
            <span>fewer false positives</span>
          </div>

          <div className="publication-stat">
            <strong>71%</strong>
            <span>question-generation usability</span>
          </div>

          <div className="publication-stat">
            <strong>2026</strong>
            <span>published research</span>
          </div>

        </div>

      </div>

      <div className="publication-footer">
        <span>
          Asmita Tripathi · Chaitanya Gupta · Dr. Rajni Sehgal Kaushik
        </span>

        <span>
          AI · RAG · OCR · Semantic Retrieval
        </span>
      </div>
      <div className="publication-actions">
  <a
    href="/Prep-Wise-Paper.pdf"
    target="_blank"
    rel="noopener noreferrer"
    className="paper-link"
  >
    Read Paper
    <span>↗</span>
  </a>
</div>

    </article>

  </div>
</section>


      {/* ================= CERTIFICATION ================= */}
<section
  id="certification"
  className="certification-section px-6 py-24 md:px-10 md:py-32"
>
  <div className="mx-auto max-w-7xl">

    <div className="cert-card">

      <div className="cert-content">

        <div className="cert-topline">
          <span className="cert-label">
            Certification
          </span>

          <span className="cert-year">
            2025
          </span>
        </div>

        <h2>
          Fundamentals of Deep Learning
        </h2>

        <p className="cert-issuer">
          NVIDIA · March 6, 2025
        </p>

        <p className="cert-description">
          Certificate of Competency awarded by NVIDIA for demonstrating
          competence in the completion of Fundamentals of Deep Learning.
        </p>

      </div>

      <a
        href="/certificate/NVIDIA-Certificate.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="certificate-button"
      >
        View Certificate
        <span>↗</span>
      </a>

    </div>

  </div>
</section>


      {/* ================= CONTACT ================= */}

     <section
  id="contact"
  className="contact-section px-6 py-24 md:px-10 md:py-28"
>
  <div className="mx-auto max-w-7xl">

    <div className="contact-card">

      <div className="contact-intro">

        <p className="dark-label">
          Get in touch
        </p>

        <h2 className="contact-heading">
          Let&apos;s build something
          <span className="gradient-text"> useful.</span>
        </h2>

        <p className="contact-description">
          Open to software engineering and data-focused opportunities,
          with a growing interest in building practical AI-powered
          solutions.
        </p>

      </div>

      <div className="contact-links">

        <div className="contact-email">

          <span className="contact-link-label">
            Email
          </span>

          <a
            href="mailto:tripathiasmita07@gmail.com"
            className="email-link"
          >
            tripathiasmita07@gmail.com
          </a>

        </div>

        <div className="social-links">

          <a
            href="https://github.com/Asmita-Tripathi"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/in/asmita-tripathi17/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
          >
            LinkedIn ↗
          </a>

        </div>

      </div>

    </div>

    <div className="contact-footer">
      <span>
        © {new Date().getFullYear()} Asmita Tripathi
      </span>

      <span>
        Built with Next.js
      </span>
    </div>

  </div>
</section>


</main>
  );
}