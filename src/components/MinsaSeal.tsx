import { ShieldCheck, Award, BadgeCheck, Stethoscope } from "lucide-react";

const seals = [
  { icon: ShieldCheck, title: "Autorización MINSA", desc: "Categoría II-1 vigente" },
  { icon: Award, title: "Personal certificado", desc: "Colegio Médico del Perú" },
  { icon: BadgeCheck, title: "Bioseguridad", desc: "Protocolos COVID-19" },
  { icon: Stethoscope, title: "Equipos calibrados", desc: "Normativa DIGEMID" },
];

const MinsaSeal = () => (
  <section aria-label="Certificaciones y cumplimiento" className="py-12 bg-secondary/40 border-y border-border">
    <div className="container">
      <div className="text-center mb-8">
        <div className="text-sm font-semibold text-primary uppercase tracking-wider">
          Confianza y cumplimiento
        </div>
        <h3 className="text-xl md:text-2xl font-bold mt-2">
          Una clínica certificada y comprometida con tu seguridad
        </h3>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {seals.map((s) => (
          <div
            key={s.title}
            className="flex items-center gap-3 bg-card border border-border rounded-2xl px-4 py-3 shadow-card"
          >
            <div className="h-11 w-11 rounded-xl bg-gradient-hero grid place-items-center shrink-0">
              <s.icon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-sm">{s.title}</div>
              <div className="text-xs text-muted-foreground">{s.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default MinsaSeal;
