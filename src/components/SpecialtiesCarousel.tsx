import { useRef } from "react";
import Autoplay from "embla-carousel-autoplay";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import cardiology from "@/assets/spec-cardiology.jpg";
import pediatrics from "@/assets/spec-pediatrics.jpg";
import surgery from "@/assets/spec-surgery.jpg";
import laboratory from "@/assets/spec-laboratory.jpg";
import emergency from "@/assets/spec-emergency.jpg";

const slides = [
  {
    img: cardiology,
    title: "Cardiología de precisión",
    desc: "Diagnóstico y tratamiento del corazón con tecnología avanzada y especialistas certificados.",
  },
  {
    img: pediatrics,
    title: "Pediatría con calidez",
    desc: "Cuidado integral para los más pequeños en un entorno seguro, cálido y profesional.",
  },
  {
    img: surgery,
    title: "Sala de operaciones moderna",
    desc: "Quirófanos equipados con tecnología de última generación y un equipo quirúrgico experto.",
  },
  {
    img: laboratory,
    title: "Laboratorio clínico confiable",
    desc: "Resultados precisos y rápidos con altos estándares de calidad y bioseguridad.",
  },
  {
    img: emergency,
    title: "Emergencias 24/7",
    desc: "Atención inmediata las 24 horas con ambulancias equipadas según normas del MINSA.",
  },
];

const SpecialtiesCarousel = () => {
  const plugin = useRef(Autoplay({ delay: 4500, stopOnInteraction: false }));

  return (
    <section className="py-16 lg:py-20 bg-card border-y border-border">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
            Lo mejor de nuestra clínica
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-3">
            Excelencia médica en cada especialidad
          </h2>
          <p className="text-muted-foreground">
            Conoce los atributos que nos hacen el centro médico de preferencia en San Martín.
          </p>
        </div>

        <Carousel
          opts={{ loop: true, align: "start" }}
          plugins={[plugin.current]}
          className="w-full"
        >
          <CarouselContent>
            {slides.map((s) => (
              <CarouselItem key={s.title} className="md:basis-1/2 lg:basis-1/3">
                <div className="group relative overflow-hidden rounded-3xl shadow-card aspect-[4/5] md:aspect-[3/4]">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-background">
                    <h3 className="text-xl md:text-2xl font-bold mb-2">{s.title}</h3>
                    <p className="text-sm opacity-90">{s.desc}</p>
                  </div>
                </div>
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

export default SpecialtiesCarousel;
