import { Link } from "react-router-dom";
import { SITE_DATA } from "@/config/siteData";
import { Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary py-16 px-6">
      <div className="container-narrow flex justify-center">
        <div className="bg-card/10 backdrop-blur-sm border border-card/20 rounded-xl px-8 py-10 md:px-12 md:py-12 max-w-lg w-full text-center">
          <h3 className="text-xl font-semibold text-primary-foreground mb-1">
            {SITE_DATA.name}
          </h3>
          <p className="text-primary-foreground/70 text-sm mb-6">
            {SITE_DATA.title}
          </p>

          <div className="flex flex-col gap-3 text-sm text-primary-foreground/80 mb-6">
            <div className="flex items-center justify-center gap-2">
              <MapPin size={14} className="text-accent shrink-0" />
              <span>{SITE_DATA.address}</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Phone size={14} className="text-accent shrink-0" />
              <a href={SITE_DATA.phoneHref} className="link-underline">
                {SITE_DATA.phone}
              </a>
            </div>
          </div>

          <p className="text-primary-foreground/50 text-xs mb-4">
            P.IVA: {SITE_DATA.piva}
          </p>

          <div className="flex items-center justify-center gap-4 text-xs text-primary-foreground/50">
            <Link to="/privacy" className="link-underline hover:text-primary-foreground/70 transition-colors">
              Privacy Policy
            </Link>
            <span>·</span>
            <Link to="/cookie" className="link-underline hover:text-primary-foreground/70 transition-colors">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
