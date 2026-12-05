import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { FeaturesGrid } from "@/components/site/FeaturesGrid";
import { Properties } from "@/components/site/Properties";
import { Testimonials } from "@/components/site/Testimonials";
import { SiteFooter } from "@/components/site/SiteFooter";
import { VoiceflowWidget } from "@/components/site/VoiceflowWidget";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "The Sunday House — Refined Shortlet Stays" },
      { name: "description", content: "Discover ten thoughtfully curated shortlet homes, with considered amenities and nightly rates from $120." },
      { property: "og:title", content: "The Sunday House — Refined Shortlet Stays" },
      { property: "og:description", content: "Discover ten thoughtfully curated shortlet homes, with considered amenities and nightly rates from $120." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: "The Sunday House — Refined Shortlet Stays" },
      { name: "twitter:description", content: "Discover ten thoughtfully curated shortlet homes, with considered amenities and nightly rates from $120." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <Properties />
      <FeaturesGrid />
      <Testimonials />
      <SiteFooter />
      <VoiceflowWidget />
    </main>
  );
}
