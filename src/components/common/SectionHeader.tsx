interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
}: SectionHeaderProps) {
  const alignmentClasses =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <div className={`max-w-2xl mb-10 flex flex-col ${alignmentClasses}`}>
      {badge && (
        <span className="inline-flex items-center gap-2 rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-primary mb-3">
          <span className="size-1.5 rounded-full bg-primary" />
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-base-content">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-base-content/70 leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
