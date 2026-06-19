import { Search, CalendarCheck, Stethoscope } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Elige tu especialidad",
    desc: "Explora nuestras 12 especialidades y encuentra al profesional adecuado para ti.",
  },
  {
    icon: CalendarCheck,
    title: "Reserva tu cita",
    desc: "Agenda en línea, por WhatsApp o llamando al 942 868 247. Confirmación inmediata.",
  },
  {
    icon: Stethoscope,
    title: "Recibe atención",
    desc: "Acude a tu cita y recibe atención de calidad con nuestros médicos certificados.",
  },
];

const HowToBook = () => (
  <section className="py-20 lg:py-24 bg-background">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
          Agenda en 3 pasos
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Reservar tu cita es muy fácil</h2>
        <p className="text-muted-foreground">
          Un proceso simple y rápido para que recibas la atención que mereces.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 relative">
        {steps.map((s, i) => (
          <div
            key={s.title}
            className="relative bg-card border border-border rounded-3xl p-8 shadow-card hover:shadow-soft hover:-translate-y-1 transition-smooth"
          >
            <div className="absolute -top-4 -left-4 h-10 w-10 rounded-full bg-gradient-hero text-primary-foreground grid place-items-center font-bold shadow-soft">
              {i + 1}
            </div>
            <div className="h-14 w-14 rounded-2xl bg-secondary grid place-items-center mb-5">
              <s.icon className="h-7 w-7 text-primary" />
            </div>
            <h3 className="font-bold text-lg mb-2">{s.title}</h3>
            <p className="text-sm text-muted-foreground">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HowToBook;
