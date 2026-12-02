import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { Snowfall } from "@/components/Snowfall";
import { Button } from "@/components/ui/button";
import { SEASONAL_PRODUCTS } from "@/lib/catalog";
import { useSelection } from "@/lib/selection";
import { toast } from "sonner";

export const Route = createFileRoute("/seasonal")({
  head: () => ({
    meta: [
      { title: "Winter Items — Maison Variétés" },
      { name: "description", content: "Our rotating collection of seasonal specials." },
      { property: "og:title", content: "Winter Items — Maison Variétés" },
      { property: "og:description", content: "Catch these limited-time items before the menu changes." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SeasonalPage,
});

function SeasonalPage() {
  const { addItem } = useSelection();
  return (
    <div className="relative isolate min-h-screen">
      <div aria-hidden className="winter-page-background pointer-events-none fixed inset-0 -z-10 bg-winter-background">
        <Snowfall />
      </div>
    <SiteShell>
      <section className="pt-8 md:pt-10 px-6">
        <div className="mx-auto max-w-7xl">
          <Link
            to="/"
            hash="categories"
            className="inline-flex items-center gap-2 text-sm text-[#1F1F1F] hover:text-[#BDBA93] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="tracking-wide">Back to Categories</span>
          </Link>
        </div>
      </section>

      <section className="pt-6 pb-16 md:pb-20 px-6">
        <div className="mx-auto max-w-7xl">
            <div className="relative py-14 md:py-20 text-winter-foreground">

            <div className="relative z-10">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <div className="mb-4 flex items-center justify-between gap-2 sm:justify-center sm:gap-10 md:gap-14">
                  <span className="w-12 h-12 sm:w-16 sm:h-16 md:w-28 md:h-28 shrink-0 overflow-hidden rounded-2xl">
                    <img
                      src="/images/winter-left-penguin.jpg"
                      alt="Penguin enjoying a cookie"
                      className="h-full w-full object-cover"
                      style={{ transform: "scale(-2.3, 2.3)", transformOrigin: "57% 49%" }}
                    />
                  </span>
                  <h1 className="min-w-0 flex-1 whitespace-nowrap font-serif text-[1.9rem] leading-tight sm:text-5xl md:text-6xl">Winter Items</h1>
                  <span className="w-12 h-12 sm:w-16 sm:h-16 md:w-28 md:h-28 shrink-0 overflow-hidden rounded-2xl">
                    <img
                      src="/images/winter-right-penguin.jpg"
                      alt="Penguin holding a Variétés drink"
                      className="h-full w-full object-cover"
                      style={{ transform: "scale(1.9)", transformOrigin: "50% 47%" }}
                    />
                  </span>
                </div>
                <p className="text-winter-foreground/80 text-base leading-relaxed">
                  Catch these limited-time items before the menu changes.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-8">
                {SEASONAL_PRODUCTS.map((product) => (
                  <article key={product.id} className="group relative rounded-[2rem] overflow-hidden glass shadow-soft hover:shadow-luxury transition-all duration-500 hover:-translate-y-2 text-foreground">
                    <div className="aspect-[4/5] overflow-hidden">
                      {product.image ? (
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div aria-hidden className="h-full w-full shimmer-bg" />
                      )}
                    </div>
                    <div className="p-6">
                      <div className="flex items-baseline justify-between gap-3 mb-4">
                        <h2 className="font-serif text-2xl">{product.name}</h2>
                        <span className="shrink-0 font-serif text-xl">${product.price.toFixed(2)}</span>
                      </div>
                      <p className="mb-5 whitespace-pre-line text-sm leading-relaxed text-muted-foreground">{product.desc}</p>
                      <Button className="w-full h-11 rounded-full text-xs uppercase hover:shadow-luxury transition-all hover:scale-[1.02]" onClick={() => {
                        addItem(product, []);
                        toast.success(`${product.name} added`);
                      }}>
                        Add to Selection
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
    </div>
  );
}
