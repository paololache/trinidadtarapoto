import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import about1 from "@/assets/about-1.jpg";
import about2 from "@/assets/about-2.jpg";
import about3 from "@/assets/about-3.jpg";
import about4 from "@/assets/about-4.jpg";
import about5 from "@/assets/about-5.jpg";
import about6 from "@/assets/about-6.jpg";
import aboutUci from "@/assets/about-uci.jpg.asset.json";
import aboutUuci from "@/assets/about-uuci.jpg.asset.json";
import aboutEnfermera from "@/assets/about-enfermera.jpg.asset.json";

const images = [
  { src: about1, alt: "Farmacia" },
  { src: about2, alt: "Sala de cirugía" },
  { src: about3, alt: "Tomografía Philips" },
  { src: about4, alt: "Estación de monitoreo" },
  { src: about5, alt: "Sala de operaciones" },
  { src: about6, alt: "Atención en UCI" },
  { src: aboutUci.url, alt: "Atención en UCI con equipos de infusión" },
  { src: aboutUuci.url, alt: "Monitoreo de ventilación mecánica en UCI" },
  { src: aboutEnfermera.url, alt: "Personal de enfermería de Trinidad Tarapoto" },
];

const AboutCarousel = () => {
  const plugin = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false, stopOnMouseEnter: true }),
  );
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!api) return;
    setCurrent(api.selectedScrollSnap());
    const onSelect = () => setCurrent(api.selectedScrollSnap());
    api.on("select", onSelect);
    api.on("reInit", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  return (
    <div className="relative w-full max-w-md mx-auto">
      <Carousel
        opts={{ loop: true, duration: 40 }}
        plugins={[plugin.current]}
        setApi={setApi}
        className="w-full"
      >
        <CarouselContent>
          {images.map((img, i) => (
            <CarouselItem key={i}>
              <div className="overflow-hidden rounded-3xl shadow-card">
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="object-cover w-full aspect-[4/5] transition-transform duration-[1200ms] ease-out hover:scale-105"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="left-3 bg-background/80 backdrop-blur border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground h-10 w-10" />
        <CarouselNext className="right-3 bg-background/80 backdrop-blur border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground h-10 w-10" />
      </Carousel>

      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir a la imagen ${i + 1}`}
            onClick={() => api?.scrollTo(i)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              current === i ? "w-6 bg-primary" : "w-2 bg-primary/30 hover:bg-primary/50",
            )}
          />
        ))}
      </div>
    </div>
  );
};

export default AboutCarousel;
