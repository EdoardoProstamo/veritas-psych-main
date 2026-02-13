import { Star, ExternalLink } from "lucide-react";
import { SITE_DATA } from "@/config/siteData";
import ScrollReveal from "./ScrollReveal";

const ReviewsSection = () => {
  const fullStars = Math.floor(SITE_DATA.reviewScore);
  const hasHalf = SITE_DATA.reviewScore % 1 >= 0.3;

  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <ScrollReveal>
          <div className="max-w-lg mx-auto text-center">
            <p className="text-accent text-sm font-medium tracking-wide uppercase mb-2">Cosa dicono i pazienti</p>
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Valutazioni dei pazienti</h2>

            <p className="text-muted-foreground mb-6">
              La fiducia dei pazienti è il risultato più importante del mio lavoro.
            </p>

            <div className="flex items-center justify-center gap-1 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={28}
                  className={
                    i < fullStars
                      ? "fill-accent text-accent"
                      : i === fullStars && hasHalf
                      ? "fill-accent/50 text-accent"
                      : "text-border"
                  }
                />
              ))}
            </div>

            <p className="text-lg font-semibold text-primary mb-2">
              Valutazione media: {SITE_DATA.reviewScore} su {SITE_DATA.reviewMax}
            </p>

            <p className="text-sm text-muted-foreground mb-8">
              Basata sulle recensioni verificate dei pazienti.
            </p>

            <a
              href={SITE_DATA.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 gradient-cta text-primary-foreground px-6 py-3 rounded-lg font-medium text-sm transition-shadow hover:shadow-lg"
            >
              Consulta le recensioni su Google
              <ExternalLink size={14} />
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ReviewsSection;
