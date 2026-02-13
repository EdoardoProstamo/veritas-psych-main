import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useHeaderScroll } from "@/hooks/useHeaderScroll";
import { SITE_DATA } from "@/config/siteData";
import { Menu, X, Phone } from "lucide-react";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/servizi", label: "Servizi" },
  { to: "/contatti", label: "Contatti" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white"
    >
      <div className="container-narrow flex items-center justify-between px-6 py-4 md:px-12">
        <Link to="/" className="flex flex-col" onClick={() => setOpen(false)}>
          <span className="text-lg font-semibold tracking-tight text-primary leading-tight">
            {SITE_DATA.name}
          </span>
          <span className="text-xs text-muted-foreground tracking-wide">
            {SITE_DATA.title}
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`link-underline text-sm font-medium transition-colors duration-200 ${location.pathname === link.to
                ? "text-primary"
                : "text-muted-foreground hover:text-primary"
                }`}
            >
              {link.label}
            </Link>
          ))}
          <a
            href={SITE_DATA.phoneHref}
            className="inline-flex items-center gap-2 rounded-lg gradient-cta px-4 py-2 text-sm font-medium text-primary-foreground transition-shadow duration-200 hover:shadow-md"
          >
            <Phone size={14} />
            Chiama ora
          </a>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-primary"
          aria-label={open ? "Chiudi menu" : "Apri menu"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="flex flex-col px-6 py-4 gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium py-2 ${location.pathname === link.to
                  ? "text-primary"
                  : "text-muted-foreground"
                  }`}
              >
                {link.label}
              </Link>
            ))}
            <a
              href={SITE_DATA.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-lg gradient-cta px-4 py-3 text-sm font-medium text-primary-foreground"
            >
              <Phone size={14} />
              Chiama ora
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
