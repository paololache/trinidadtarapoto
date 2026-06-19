import { Button } from "@/components/ui/button";
import { ArrowRight, Baby, HeartPulse, Tag } from "lucide-react";

const promos = [
  {
    icon: HeartPulse,
    badge: "Chequeo preventivo",
    title: "Chequeo Integral Adulto",
    desc: "Exámenes de laboratorio, EKG y consulta médica.",
    price: "S/ 149",
    old: "S/ 220",
  },
  {
    icon: Baby,
    badge: "Paquete materno",
    title: "Plan Mamá Feliz",
    desc: "Controles prenatales, ecografías y orientación nutricional.",
    price: "S/ 499",
    old: "S/ 650",
  },
  {
    icon: Tag,
    badge: "Descuento estacional",
    title: "Campaña Vacunación 2026",
    desc: "20% de descuento en vacunas para toda la familia.",
    price: "-20%",
    old: "Por tiempo limitado",
  },
];

const PromoBanner = () => (
  <section className="py-20 lg:py-24 bg-card">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">
          Promociones vigentes
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Cuida tu salud, aprovecha</h2>
        <p className="text-muted-foreground">
          Paquetes y descuentos pensados para ti y tu familia.
        </p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {promos.map((p) => (
          <div
            key={p.title}
            className="relative overflow-hidden rounded-3xl p-8 bg-gradient-hero text-primary-foreground shadow-glow hover:-translate-y-1 transition-smooth"
          >
            <div className="absolute -top-12 -right-12 h-40 w-40 rounded-full bg-primary-foreground/10 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative">
              <div className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary-foreground/15 backdrop-blur text-xs font-semibold mb-5">
                {p.badge}
              </div>
              <div className="h-14 w-14 rounded-2xl bg-primary-foreground/15 backdrop-blur grid place-items-center mb-5">
                <p.icon className="h-7 w-7" />
              </div>
              <h3 className="font-bold text-xl mb-2">{p.title}</h3>
              <p className="text-sm opacity-90 mb-5">{p.desc}</p>
              <div className="flex items-end gap-2 mb-5">
                <span className="text-3xl font-extrabold">{p.price}</span>
                <span className="text-sm line-through opacity-70 mb-1">{p.old}</span>
              </div>
              <Button
                asChild
                variant="secondary"
                className="rounded-full bg-primary-foreground text-primary hover:bg-primary-foreground/90"
              >
                <a href="#contacto">
                  Quiero esta promo <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default PromoBanner;
