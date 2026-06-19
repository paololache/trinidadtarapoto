import { ShieldCheck } from "lucide-react";

const partners = ["Rímac", "Pacífico", "La Positiva", "EsSalud", "Mapfre", "Sanitas"];

const TrustBar = () => (
  <section aria-label="Aseguradoras y convenios" className="bg-card border-b border-border">
    <div className="container py-6">
      <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        <div className="flex items-center gap-2 text-sm font-semibold text-primary uppercase tracking-wider shrink-0">
          <ShieldCheck className="h-4 w-4" />
          Aseguradoras y convenios
        </div>
        <div className="flex-1 flex flex-wrap items-center gap-3 md:gap-4">
          {partners.map((p) => (
            <div
              key={p}
              className="px-4 py-2 rounded-full border border-border bg-secondary/50 text-sm font-semibold text-foreground/70 hover:text-primary hover:border-primary/30 transition-smooth"
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default TrustBar;
