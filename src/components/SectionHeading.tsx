type Props = {
  number?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
  id?: string;
};

export function SectionHeading({
  number,
  eyebrow,
  title,
  subtitle,
  align = "left",
  light = false,
  id,
}: Props) {
  const center = align === "center";
  return (
    <div className={`mb-10 md:mb-14 ${center ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}`}>
      {(number || eyebrow) && (
        <p className={`eyebrow ${center ? "justify-center" : ""} ${light ? "!text-adn" : ""}`}>
          {number && (
            <span className={`font-heading text-sm font-bold ${light ? "text-adn" : "text-royal"}`}>
              {number}
            </span>
          )}
          {number && eyebrow && <span className={light ? "text-adn/60" : "text-trait"} aria-hidden="true">—</span>}
          {eyebrow && <span>{eyebrow}</span>}
        </p>
      )}
      <h2
        id={id}
        className={`mt-3 font-heading text-[30px] font-bold leading-tight md:text-[48px] ${light ? "text-white" : "text-marine"}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base md:text-lg leading-relaxed ${light ? "text-white/85" : "text-gris"}`}>
          {subtitle}
        </p>
      )}
      <div className={`mt-5 flex ${center ? "justify-center" : ""}`}>
        <span className="h-1.5 w-16 rounded-full" style={{ background: "var(--degrade-vivant)" }} aria-hidden="true" />
      </div>
    </div>
  );
}
