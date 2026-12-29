type TagProps = { children: React.ReactNode; tone?: "light" | "dark" };

export function Tag({ children, tone = "light" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${
        tone === "dark"
          ? "border-white/10 bg-white/5 text-slate-300"
          : "border-slate-200 bg-white text-slate-600"
      }`}
    >
      {children}
    </span>
  );
}
