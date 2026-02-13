import { Phone } from "lucide-react";
import { SITE_DATA } from "@/config/siteData";
import ScrollReveal from "./ScrollReveal";
import ctaImg from "@/assets/cta-finale.jpg";

const CTASection = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 img-hover-container">
        <img
          src={ctaImg}
          alt="Ambiente accogliente per il benessere psicologico"
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-primary/75" />
      </div>

      <div className="relative z-10 container-narrow px-6 md:px-12 text-center">
        <ScrollReveal>
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Il primo passo è il più importante
          </h2>
          <p className="text-primary-foreground/80 text-lg max-w-xl mx-auto mb-8">
            Contattami per un primo colloquio conoscitivo. Insieme, troveremo il percorso più adatto a te.
          </p>
          <a
            href={SITE_DATA.phoneHref}
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-medium text-base transition-all duration-200 hover:shadow-xl hover:scale-[1.02]"
          >
            <Phone size={18} />
            Chiama: {SITE_DATA.phone}
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default CTASection;
