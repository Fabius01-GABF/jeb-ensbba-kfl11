type Props = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function PageHero({ eyebrow, title, description }: Props) {
  return (
    <section className="bg-hero-gradient text-white py-14 md:py-20 relative overflow-hidden">
      <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-adn/15 blur-3xl" aria-hidden="true" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-40 w-40 rounded-full bg-vert-biotech/15 blur-2xl" aria-hidden="true" />
      <div className="container-shell relative">
        <p className="eyebrow !text-adn">{eyebrow}</p>
        <h1 className="mt-4 font-heading text-[36px] md:text-[56px] font-bold leading-tight max-w-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-white/85 text-lg leading-relaxed">{description}</p>
        )}
      </div>
    </section>
  );
}
