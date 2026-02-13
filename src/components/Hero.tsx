import { Link } from "react-router-dom";
import { SITE_DATA } from "@/config/siteData";
import { Phone, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-studio.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-end md:items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImg}
          alt="Studio di psicoterapia a Roma – ambiente accogliente e riservato"
          className="w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/50 to-primary/20" />
      </div>

      <div className="relative z-10 container-narrow px-6 md:px-12 py-24 md:py-0">
        <div className="max-w-xl bg-card/95 backdrop-blur-sm rounded-xl p-8 md:p-10 shadow-lg border border-border/30">
          <p
            className="text-accent text-sm font-medium tracking-wide uppercase mb-3 opacity-0 animate-stagger-in"
            style={{ animationDelay: "100ms" }}
          >
            {SITE_DATA.title}
          </p>
          <h1
            className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight mb-4 opacity-0 animate-stagger-in"
            style={{ animationDelay: "200ms" }}
          >
            {SITE_DATA.name}
          </h1>
          <p
            className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8 opacity-0 animate-stagger-in"
            style={{ animationDelay: "300ms" }}
          >
            Uno spazio sicuro e riservato per prendersi cura del proprio benessere
            psicologico, nel cuore di Roma.
          </p>
          <div
            className="flex flex-col sm:flex-row gap-3 opacity-0 animate-stagger-in"
            style={{ animationDelay: "400ms" }}
          >
            <a
              href={SITE_DATA.phoneHref}
              className="inline-flex items-center justify-center gap-2 gradient-cta text-primary-foreground px-6 py-3 rounded-lg font-medium text-sm transition-shadow hover:shadow-lg"
            >
              <Phone size={16} />
              Prenota un colloquio
            </a>
            <Link
              to="/servizi"
              className="inline-flex items-center justify-center gap-2 border border-border bg-background/80 text-primary px-6 py-3 rounded-lg font-medium text-sm transition-colors hover:bg-muted"
            >
              Scopri i servizi
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
