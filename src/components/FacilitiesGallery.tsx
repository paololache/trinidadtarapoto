import about1 from "@/assets/about-1.jpg";
import about2 from "@/assets/about-2.jpg";
import about3 from "@/assets/about-3.jpg";
import about4 from "@/assets/about-4.jpg";
import about5 from "@/assets/about-5.jpg";
import about6 from "@/assets/about-6.jpg";
import mri from "@/assets/mri-room.jpg";

const tiles: { src: string; alt: string; className: string }[] = [
  { src: about1, alt: "Recepción de la clínica", className: "md:col-span-2 md:row-span-2 aspect-square" },
  { src: about2, alt: "Sala de hospitalización", className: "aspect-[4/3]" },
  { src: mri, alt: "Sala de resonancia magnética", className: "aspect-[4/3]" },
  { src: about3, alt: "Consultorio médico", className: "aspect-[4/3]" },
  { src: about4, alt: "Unidad de cuidados intensivos", className: "aspect-[4/3]" },
  { src: about5, alt: "Sala de espera", className: "md:col-span-2 aspect-[16/9]" },
  { src: about6, alt: "Equipo médico", className: "md:col-span-2 aspect-[16/9]" },
];

const FacilitiesGallery = () => (
  <section id="instalaciones" className="py-20 lg:py-24 bg-background">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
          Nuestras instalaciones
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Un espacio diseñado para cuidarte</h2>
        <p className="text-muted-foreground">
          Recorre algunos de nuestros ambientes pensados para tu comodidad y seguridad.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-auto gap-3 md:gap-4">
        {tiles.map((t) => (
          <div
            key={t.alt}
            className={`group relative overflow-hidden rounded-2xl shadow-card ${t.className}`}
          >
            <img
              src={t.src}
              alt={t.alt}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <span className="text-primary-foreground text-sm font-semibold">{t.alt}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FacilitiesGallery;
