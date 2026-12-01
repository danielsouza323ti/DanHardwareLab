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
    align === "center" ? "text-center mx-auto" : "text-left";

  return (
    <div className={`max-w-2xl mb-10 ${alignmentClasses}`}>
      {badge && (
        <span className="badge badge-primary badge-outline mb-3 font-medium">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-base-content">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 text-base sm:text-lg text-base-content/70">
          {subtitle}
        </p>
      )}
    </div>
  );
}
