const ITEMS = [
  "Product Design",
  "Brand Identity",
  "Framer",
  "WordPress",
  "UX Strategy",
  "Motion Design",
  "Web Development",
  "Illustration",
];

export default function Marquee() {
  return (
    <section aria-hidden className="border-y border-foreground-10 bg-foreground py-6 text-background overflow-hidden">
      <div className="marquee-track">
        {[...ITEMS, ...ITEMS, ...ITEMS, ...ITEMS].map((item, i) => (
          <span key={i} className="font-display flex items-center gap-8 px-8 text-4xl italic sm:text-5xl">
            {item}
            <span className="inline-block h-3 w-3 rounded-full bg-accent" />
          </span>
        ))}
      </div>
    </section>
  );
}
