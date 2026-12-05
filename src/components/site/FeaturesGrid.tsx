import { BedDouble, Wifi, Lock, Waves, Tv, ChefHat, Bell, Car } from "lucide-react";

const features = [
  { icon: BedDouble, title: "2 Bedrooms", desc: "Plush king beds with premium linens" },
  { icon: Wifi, title: "High-Speed Wi-Fi", desc: "Gigabit fibre, ideal for remote work" },
  { icon: Lock, title: "Smart Lock", desc: "Keyless check-in, anytime arrival" },
  { icon: Waves, title: "Infinity Pool", desc: "Rooftop pool with skyline views" },
  { icon: Tv, title: "Smart TV", desc: "Netflix, Prime & local streaming" },
  { icon: ChefHat, title: "Full Kitchen", desc: "Chef-grade appliances & cookware" },
  { icon: Bell, title: "24/7 Concierge", desc: "Real humans, always on call" },
  { icon: Car, title: "Secure Parking", desc: "Private bay with EV charging" },
];

export function FeaturesGrid() {
  return (
    <section id="features" className="border-y border-border bg-muted/40 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-5 border-b border-border pb-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold uppercase text-primary">The details</span>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-6xl">
              Everything you need, <em className="not-italic text-primary">nothing you don't</em>.
            </h2>
          </div>
          <p className="max-w-md leading-relaxed text-muted-foreground">
            Thoughtfully equipped so you can settle in the moment you arrive.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, desc }, index) => (
            <article key={title} className="border-t border-border py-5 sm:py-6">
              <div className="flex items-center justify-between">
                <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                <span className="font-display text-sm text-muted-foreground">0{index + 1}</span>
              </div>
              <h3 className="mt-6 font-display text-xl font-medium">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}