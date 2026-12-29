type SectionHeaderProps = {
  eyebrow: string;
  title: React.ReactNode;
  tone?: "light" | "dark";
};

export function SectionHeader({ eyebrow, title, tone = "light" }: SectionHeaderProps) {
  const dark = tone === "dark";
  return (
    <header className="mb-12 md:mb-16">
      <p className={`eyebrow ${dark ? "text-blue-300" : "text-brand"}`}>{eyebrow}</p>
      <h2
        className={`mt-3 max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight text-balance md:text-5xl ${
          dark ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
    </header>
  );
}
