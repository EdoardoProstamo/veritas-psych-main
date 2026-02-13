import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SERVICES } from "@/config/siteData";
import ScrollReveal from "./ScrollReveal";

import imgSupporto from "@/assets/service-supporto.jpg";
import imgPsicoterapia from "@/assets/service-psicoterapia.jpg";
import imgAnsia from "@/assets/service-ansia.jpg";
import imgCrescita from "@/assets/service-crescita.jpg";
import imgConsulenza from "@/assets/service-consulenza.jpg";

const SERVICE_IMAGES = [imgSupporto, imgPsicoterapia, imgAnsia, imgCrescita, imgConsulenza];

const ServicesPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-accent text-sm font-medium tracking-wide uppercase mb-2">Come posso aiutarti</p>
            <h2 className="text-3xl md:text-4xl font-bold">I miei servizi</h2>
          </div>
        </ScrollReveal>

        <div className="space-y-8">
          {SERVICES.map((service, i) => (
            <ScrollReveal key={service.id} delay={i * 60}>
              <div className={`card-premium flex flex-col md:flex-row ${i % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
                <div className="img-hover-container md:w-2/5 aspect-[4/3] md:aspect-auto">
                  <img
                    src={SERVICE_IMAGES[i]}
                    alt={service.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 md:p-8 lg:p-10 flex flex-col justify-center md:w-3/5">
                  <h3 className="text-xl md:text-2xl font-semibold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{service.brief}</p>
                  <Link
                    to={`/servizi#${service.id}`}
                    className="inline-flex items-center gap-1 text-sm font-medium text-accent link-underline self-start"
                  >
                    Scopri di più
                    <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPreview;
