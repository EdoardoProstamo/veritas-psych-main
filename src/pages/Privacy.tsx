import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_DATA } from "@/config/siteData";

const Privacy = () => {
  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <>
      <Header />
      <main className="pt-28 pb-16">
        <div className="container-narrow px-6 md:px-12 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-8">Privacy Policy</h1>

          <div className="prose prose-sm max-w-none text-muted-foreground space-y-6">
            <p>
              Informativa sulla privacy ai sensi dell'art. 13 del Regolamento (UE) 2016/679 (GDPR).
            </p>

            <h2 className="text-lg font-semibold text-primary">Titolare del trattamento</h2>
            <p>
              {SITE_DATA.name} – {SITE_DATA.title}<br />
              {SITE_DATA.address}<br />
              Telefono: {SITE_DATA.phone}<br />
              P.IVA: {SITE_DATA.piva}
            </p>

            <h2 className="text-lg font-semibold text-primary">Tipologia di dati raccolti</h2>
            <p>
              Il presente sito web non raccoglie dati personali degli utenti attraverso form di contatto o sistemi di registrazione.
              I dati di navigazione (indirizzo IP, orario di accesso, pagine visitate) possono essere raccolti in forma anonima
              per finalità statistiche e di miglioramento del servizio.
            </p>

            <h2 className="text-lg font-semibold text-primary">Finalità del trattamento</h2>
            <p>
              Eventuali dati personali comunicati volontariamente dall'utente (ad esempio tramite chiamata telefonica)
              saranno trattati esclusivamente per rispondere alle richieste dell'utente e per la gestione del rapporto professionale,
              nel rispetto del segreto professionale previsto dal Codice Deontologico degli Psicologi Italiani.
            </p>

            <h2 className="text-lg font-semibold text-primary">Base giuridica del trattamento</h2>
            <p>
              Il trattamento dei dati si fonda sul consenso dell'interessato e sull'esecuzione di misure precontrattuali
              o contrattuali, ai sensi dell'art. 6, par. 1, lett. a) e b) del GDPR.
            </p>

            <h2 className="text-lg font-semibold text-primary">Conservazione dei dati</h2>
            <p>
              I dati personali saranno conservati per il tempo strettamente necessario al perseguimento delle finalità
              per cui sono stati raccolti, nel rispetto della normativa vigente.
            </p>

            <h2 className="text-lg font-semibold text-primary">Diritti dell'interessato</h2>
            <p>
              Ai sensi degli artt. 15-22 del GDPR, l'interessato ha il diritto di accedere ai propri dati personali,
              chiederne la rettifica, la cancellazione, la limitazione del trattamento, la portabilità,
              nonché di opporsi al trattamento. Per esercitare tali diritti è possibile contattare il Titolare
              ai recapiti indicati.
            </p>

            <h2 className="text-lg font-semibold text-primary">Modifiche alla presente informativa</h2>
            <p>
              Il Titolare si riserva il diritto di modificare la presente informativa in qualsiasi momento.
              Si consiglia di consultare periodicamente questa pagina.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Privacy;
