import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import CTASection from "@/components/CTASection";
import { SERVICES } from "@/config/siteData";

import imgSupporto from "@/assets/service-supporto.jpg";
import imgPsicoterapia from "@/assets/service-psicoterapia.jpg";
import imgAnsia from "@/assets/service-ansia.jpg";
import imgCrescita from "@/assets/service-crescita.jpg";
import imgConsulenza from "@/assets/service-consulenza.jpg";
import informativaImg from "@/assets/informativa.jpg";

const SERVICE_IMAGES = [imgSupporto, imgPsicoterapia, imgAnsia, imgCrescita, imgConsulenza];

const Servizi = () => {
  const { hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  return (
    <>
      <Header />
      <main>
        <section className="pt-28 pb-16 px-6 md:px-12 bg-warm-gray">
          <div className="container-narrow text-center">
            <p className="text-accent text-sm font-medium tracking-wide uppercase mb-2">Come posso aiutarti</p>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">I miei servizi</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Ogni percorso è pensato per rispondere alle esigenze specifiche della persona, in un contesto di ascolto, riservatezza e professionalità.
            </p>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-narrow space-y-20">
            {SERVICES.map((service, i) => (
              <ScrollReveal key={service.id}>
                <div
                  id={service.id}
                  className={`flex flex-col md:flex-row gap-8 md:gap-12 items-center ${
                    i % 2 !== 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="img-hover-container rounded-xl w-full md:w-2/5 aspect-[4/3]">
                    <img
                      src={SERVICE_IMAGES[i]}
                      alt={service.title}
                      className="w-full h-full object-cover rounded-xl"
                      loading="lazy"
                    />
                  </div>
                  <div className="md:w-3/5">
                    <h2 className="text-2xl md:text-3xl font-bold mb-4">{service.title}</h2>
                    <p className="text-muted-foreground leading-relaxed text-base">{service.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        <section className="section-padding bg-warm-gray">
          <div className="container-narrow">
            <ScrollReveal>
              <div className="card-premium flex flex-col md:flex-row overflow-hidden">
                <div className="img-hover-container md:w-2/5 aspect-[4/3] md:aspect-auto">
                  <img
                    src={informativaImg}
                    alt="Approfondimento sul percorso psicologico"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center md:w-3/5">
                  <h2 className="text-2xl font-bold mb-3">Un percorso su misura per te</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Ogni persona è unica e merita un approccio personalizzato. Durante il primo colloquio
                    valuteremo insieme le tue esigenze per costruire il percorso più adatto. Non esiste
                    un approccio universale: la terapia è un lavoro collaborativo che rispetta i tuoi tempi
                    e le tue risorse.
                  </p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
};

export default Servizi;
