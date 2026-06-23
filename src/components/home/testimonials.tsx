import { FadeIn, Stagger, StaggerItem } from "@/components/motion/reveal";

const testimonials = [
  {
    quote:
      "Rebuilt my home office from a Deskora guide in a weekend. My back stopped hurting and I actually want to sit down now.",
    name: "Priya N.",
    role: "Frontend developer",
  },
  {
    quote:
      "The Amazon picks are the only ones I trust anymore. No fluff, just gear that's genuinely good for the price.",
    name: "Marcus T.",
    role: "Freelance designer",
  },
  {
    quote:
      "As a student on a budget, the study-space setups gave me a calm corner that finally helps me focus.",
    name: "Aisha K.",
    role: "Grad student",
  },
];

export function Testimonials() {
  return (
    <section className="bg-mist py-20 sm:py-28">
      <div className="container">
        <FadeIn className="text-center">
          <p className="eyebrow">Loved by makers</p>
          <h2 className="heading-display mt-2 text-3xl sm:text-4xl">
            Desks, leveled up
          </h2>
        </FadeIn>

        <Stagger className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((t) => (
            <StaggerItem key={t.name}>
              <figure className="flex h-full flex-col rounded-2xl border border-border bg-white p-6 shadow-soft">
                <blockquote className="flex-1 text-[15px] leading-relaxed text-slate">
                  "{t.quote}"
                </blockquote>
                <figcaption className="mt-5 border-t border-border pt-4">
                  <p className="text-sm font-semibold text-ink">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
