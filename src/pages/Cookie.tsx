import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_DATA } from "@/config/siteData";

const Cookie = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <Header />
      <main className="pt-28 pb-16">
        <div className="container-narrow px-6 md:px-12 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Cookie Policy</h1>

          <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
            <p>
              Informativa sull'utilizzo dei cookie ai sensi della normativa europea e nazionale vigente.
            </p>

            <h2 className="text-lg font-semibold text-primary">Cosa sono i cookie</h2>
            <p>
              I cookie sono piccoli file di testo che vengono memorizzati sul dispositivo dell'utente quando visita un sito web.
              Servono a migliorare l'esperienza di navigazione e a fornire informazioni al proprietario del sito.
            </p>

            <h2 className="text-lg font-semibold text-primary">Tipologie di cookie utilizzati</h2>

            <h3 className="text-base font-medium text-primary">Cookie tecnici</h3>
            <p>
              Questo sito utilizza esclusivamente cookie tecnici necessari al corretto funzionamento del sito.
              Questi cookie non richiedono il consenso dell'utente in quanto indispensabili per la fornitura del servizio.
            </p>

            <h3 className="text-base font-medium text-primary">Cookie di terze parti</h3>
            <p>
              Il presente sito non utilizza cookie di profilazione né cookie di terze parti per finalità di marketing.
            </p>

            <h2 className="text-lg font-semibold text-primary">Gestione dei cookie</h2>
            <p>
              L'utente può gestire le preferenze sui cookie direttamente attraverso le impostazioni del proprio browser.
              La disabilitazione dei cookie tecnici potrebbe compromettere alcune funzionalità del sito.
            </p>

            <h2 className="text-lg font-semibold text-primary">Titolare del trattamento</h2>
            <p>
              {SITE_DATA.name} – {SITE_DATA.title}<br />
              {SITE_DATA.address}<br />
              P.IVA: {SITE_DATA.piva}
            </p>

            <h2 className="text-lg font-semibold text-primary">Aggiornamenti</h2>
            <p>
              La presente Cookie Policy può essere soggetta a modifiche e aggiornamenti.
              Si invita l'utente a consultare periodicamente questa pagina.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Cookie;
