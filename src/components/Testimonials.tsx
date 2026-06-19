import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import { Star, Quote } from "lucide-react";
import { Card } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const testimonials = [
  {
    name: "María Fernández",
    role: "Paciente de Cardiología",
    rating: 5,
    text: "Excelente atención desde el primer momento. Los médicos son muy profesionales y el trato humano marca la diferencia. Totalmente recomendado.",
    initials: "MF",
  },
  {
    name: "Carlos Ramírez",
    role: "Paciente de Emergencias",
    rating: 5,
    text: "Llegué a emergencias en la madrugada y la atención fue inmediata. El equipo es altamente capacitado y muy amable. Les estaré siempre agradecido.",
    initials: "CR",
  },
  {
    name: "Lucía Vásquez",
    role: "Madre de familia",
    rating: 5,
    text: "Llevo a mis hijos al área de pediatría y siempre recibimos un trato cálido. Las instalaciones son modernas y muy limpias.",
    initials: "LV",
  },
  {
    name: "Jorge Saavedra",
    role: "Paciente de Resonancia",
    rating: 5,
    text: "El servicio de resonancia magnética es de primer nivel. Resultados rápidos, precisos y con una explicación detallada del especialista.",
    initials: "JS",
  },
  {
    name: "Ana Torres",
    role: "Paciente de Ginecología",
    rating: 5,
    text: "Me sentí escuchada y bien atendida en todo momento. La doctora fue muy clara y profesional. Sin duda volveré.",
    initials: "AT",
  },
  {
    name: "Pedro Linares",
    role: "Paciente de Laboratorio",
    rating: 4,
    text: "Atención rápida y resultados confiables. El personal es muy amable y las instalaciones están siempre impecables.",
    initials: "PL",
  },
];

const Testimonials = () => {
  const plugin = useRef(Autoplay({ delay: 5000, stopOnInteraction: false }));

  return (
    <section className="py-20 lg:py-24 bg-gradient-soft">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Testimonios
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Lo que dicen nuestros pacientes
          </h2>
          <p className="text-muted-foreground">
            Más de 10 años brindando atención médica de calidad respaldados por la confianza de nuestra comunidad.
          </p>
        </div>

        <Carousel
          opts={{ loop: true, align: "start" }}
          plugins={[plugin.current]}
          className="w-full"
        >
          <CarouselContent>
            {testimonials.map((t) => (
              <CarouselItem key={t.name} className="md:basis-1/2 lg:basis-1/3">
                <Card className="relative h-full p-7 rounded-2xl border-border bg-card hover:shadow-card transition-smooth">
                  <Quote className="absolute top-5 right-5 h-8 w-8 text-primary/15" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < t.rating
                            ? "fill-accent text-accent"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm text-foreground/80 leading-relaxed mb-6">
                    "{t.text}"
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-border">
                    <div className="h-11 w-11 rounded-full bg-gradient-hero grid place-items-center text-primary-foreground font-semibold text-sm">
                      {t.initials}
                    </div>
                    <div>
                      <div className="font-semibold text-sm">{t.name}</div>
                      <div className="text-xs text-muted-foreground">{t.role}</div>
                    </div>
                  </div>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex -left-4 lg:-left-12" />
          <CarouselNext className="hidden md:flex -right-4 lg:-right-12" />
        </Carousel>
      </div>
    </section>
  );
};

export default Testimonials;
