import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { SITE_DATA } from "@/config/siteData";
import { Phone, MapPin, Clock, ExternalLink } from "lucide-react";
import studioImg from "@/assets/studio-interior.jpg";

const Contatti = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <Header />
      <main>
        <section className="pt-28 pb-16 px-6 md:px-12 bg-warm-gray">
          <div className="container-narrow text-center">
            <p className="text-accent text-sm font-medium tracking-wide uppercase mb-2">Contatti</p>
            <h1 className="text-3xl md:text-5xl font-bold mb-4">Come raggiungermi</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Lo studio si trova in una posizione centrale e facilmente raggiungibile, nel quartiere Trieste-Salario di Roma.
            </p>
          </div>
        </section>

        <section className="section-padding bg-background">
          <div className="container-narrow">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12">
              <ScrollReveal>
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Informazioni di contatto</h2>
                    <div className="space-y-5">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                          <MapPin size={18} className="text-accent" />
                        </div>
                        <div>
                          <p className="font-medium text-primary mb-1">Indirizzo</p>
                          <p className="text-muted-foreground text-sm">{SITE_DATA.address}</p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                          <Phone size={18} className="text-accent" />
                        </div>
                        <div>
                          <p className="font-medium text-primary mb-1">Telefono</p>
                          <a href={SITE_DATA.phoneHref} className="text-muted-foreground text-sm link-underline">
                            {SITE_DATA.phone}
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                          <Clock size={18} className="text-accent" />
                        </div>
                        <div>
                          <p className="font-medium text-primary mb-1">Orari</p>
                          <p className="text-muted-foreground text-sm">{SITE_DATA.orari}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <a
                      href={SITE_DATA.phoneHref}
                      className="inline-flex items-center justify-center gap-2 gradient-cta text-primary-foreground px-6 py-3 rounded-lg font-medium text-sm transition-shadow hover:shadow-lg"
                    >
                      <Phone size={16} />
                      Chiama ora
                    </a>
                    <a
                      href={SITE_DATA.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 border border-border bg-card text-primary px-6 py-3 rounded-lg font-medium text-sm transition-colors hover:bg-muted"
                    >
                      <ExternalLink size={16} />
                      Apri su Google Maps
                    </a>
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={100}>
                <div className="img-hover-container rounded-xl overflow-hidden aspect-[4/3]">
                  <img
                    src={studioImg}
                    alt="Interno dello studio del Dr. Marchini a Roma Piazza Verbano"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contatti;
