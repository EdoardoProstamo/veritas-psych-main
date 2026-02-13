import { Shield, Heart, Clock, GraduationCap } from "lucide-react";
import ScrollReveal from "./ScrollReveal";

const STRENGTHS = [
  {
    icon: Shield,
    title: "Riservatezza garantita",
    text: "Ogni colloquio è protetto dal segreto professionale, in un ambiente sicuro e accogliente.",
  },
  {
    icon: Heart,
    title: "Approccio empatico",
    text: "Ascolto attento e non giudicante, per costruire una relazione terapeutica autentica.",
  },
  {
    icon: GraduationCap,
    title: "Formazione continua",
    text: "Aggiornamento costante e metodi basati sulle più recenti evidenze scientifiche.",
  },
  {
    icon: Clock,
    title: "Percorsi personalizzati",
    text: "Ogni percorso è unico, costruito sulle esigenze e i tempi di ciascun paziente.",
  },
];

const StrengthsSection = () => {
  return (
    <section className="section-padding bg-warm-gray">
      <div className="container-narrow">
        <ScrollReveal>
          <div className="text-center mb-14">
            <p className="text-accent text-sm font-medium tracking-wide uppercase mb-2">Perché scegliermi</p>
            <h2 className="text-3xl md:text-4xl font-bold">Un approccio fondato sulla fiducia</h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {STRENGTHS.map((item, i) => (
            <ScrollReveal key={i} delay={i * 80}>
              <div className="card-premium p-6 text-center h-full">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/10 mb-4">
                  <item.icon size={22} className="text-accent" />
                </div>
                <h3 className="text-base font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StrengthsSection;
