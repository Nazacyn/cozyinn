import { ArrowUpRight, Home, Building2, Heart, Hotel, Crown, Waves, Moon, Briefcase, Trees, Users } from "lucide-react";

type Property = {
  name: string;
  type: string;
  price: string;
  img: string;
  icon: React.ComponentType<{ className?: string }>;
};

export const propertyRates: Property[] = [
  { name: "The Loft", type: "Studio", price: 160, icon: Home,
    img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80" },
  { name: "City View Suite", type: "1-Bedroom", price: 240, icon: Building2,
    img: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80" },
  { name: "The Couples Retreat", type: "1-Bedroom", price: 220, icon: Heart,
    img: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80" },
  { name: "The Grand Suite", type: "2-Bedroom", price: 280, icon: Hotel,
    img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80" },
  { name: "The Penthouse", type: "Penthouse", price: 300, icon: Crown,
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" },
  { name: "Poolside Studio", type: "Studio", price: 180, icon: Waves,
    img: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=80" },
  { name: "The Cozy Nest", type: "Studio", price: 140, icon: Moon,
    img: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80" },
  { name: "The Executive", type: "1-Bedroom", price: 200, icon: Briefcase,
    img: "https://images.unsplash.com/photo-1551776235-dde6d4829808?auto=format&fit=crop&w=1200&q=80" },
  { name: "Garden Studio", type: "Studio", price: 120, icon: Trees,
    img: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80" },
  { name: "The Family Flat", type: "2-Bedroom", price: 260, icon: Users,
    img: "https://images.unsplash.com/photo-1502672023488-70e25813eb80?auto=format&fit=crop&w=1200&q=80" },
];

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function Properties() {
  return (
    <section id="properties" className="bg-background py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col gap-5 border-b border-border pb-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold uppercase text-primary">The collection · 10 residences</span>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-6xl">
              Our <em className="not-italic text-primary">Luxury Units</em>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
            Ten thoughtfully designed homes, each with its own way of making you feel at home.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-16">
          {propertyRates.map(({ name, type, price, img, icon: Icon }) => (
            <article key={name} className="group border-t border-border pt-3">
              <div className="relative aspect-[5/4] overflow-hidden bg-muted">
                <img
                  src={img}
                  alt={`${name} — ${type}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center gap-2 text-xs font-medium uppercase text-muted-foreground">
                <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                <span>{type}</span>
              </div>
              <div className="mt-2 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
                <div>
                  <h3 className="font-display text-2xl font-medium sm:text-3xl">{name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    <span className="text-xl font-semibold text-primary">{currency.format(price)}</span>
                    <span className="ml-1">/ night</span>
                  </p>
                </div>
                <a
                  href="#book"
                  className="inline-flex min-h-11 items-center gap-2 border-b border-primary pb-1 text-sm font-semibold text-foreground transition-colors hover:text-primary"
                >
                  Book this stay
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}