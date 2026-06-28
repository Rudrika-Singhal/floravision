interface SectionTitleProps {
  children: string;
  accent?: "gold" | "leaf";
  className?: string;
}

export default function SectionTitle({
  children,
  accent = "gold",
  className = "",
}: SectionTitleProps) {
  const accentColor = accent === "leaf" ? "#7BC142" : "#C7A857";

  return (
    <h2
      className={`bracket-title font-display text-2xl font-bold text-cream sm:text-3xl md:text-4xl ${className}`}
      style={{ "--bracket-color": accentColor } as React.CSSProperties}
    >
      {children}
    </h2>
  );
}
