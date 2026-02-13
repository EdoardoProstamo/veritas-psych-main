import { Link } from "react-router-dom";
import { MapPin, Phone, ArrowRight } from "lucide-react";
import { SITE_DATA } from "@/config/siteData";
import ScrollReveal from "./ScrollReveal";

const ContactPreview = () => {
  return (
    <section className="section-padding bg-background">
      <div className="container-narrow">
        <ScrollReveal>
          <div className="card-premium p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <p className="text-accent text-sm font-medium tracking-wide uppercase mb-2">Dove trovarmi</p>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Lo studio</h2>
              <div className="space-y-3 text-muted-foreground mb-6">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-accent mt-0.5 shrink-0" />
                  <span>{SITE_DATA.address}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={16} className="text-accent shrink-0" />
                  <a href={SITE_DATA.phoneHref} className="link-underline">{SITE_DATA.phone}</a>
                </div>
              </div>
              <Link
                to="/contatti"
                className="inline-flex items-center gap-1 text-sm font-medium text-accent link-underline"
              >
                Tutti i contatti
                <ArrowRight size={14} />
              </Link>
            </div>
            <div className="img-hover-container rounded-lg w-full md:w-80 aspect-[4/3]">
              <img
                src={"/placeholder.svg"}
                alt="Studio del Dr. Marchini a Piazza Verbano, Roma"
                className="w-full h-full object-cover rounded-lg"
                loading="lazy"
              />
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ContactPreview;
