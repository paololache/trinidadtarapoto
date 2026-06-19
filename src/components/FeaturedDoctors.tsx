import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BadgeCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { specialties } from "@/data/specialties";

const featuredSlugs = ["medicina-general-2", "pediatria-2", "cardiologia", "ginecologia-2"];
const doctors = featuredSlugs
  .map((slug) => specialties.find((s) => s.slug === slug))
  .filter((s): s is (typeof specialties)[number] => Boolean(s));

const FeaturedDoctors = () => (
  <section className="py-20 lg:py-24 bg-gradient-soft">
    <div className="container">
      <div className="text-center max-w-2xl mx-auto mb-14">
        <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
          Médicos destacados
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">
          Profesionales certificados a tu servicio
        </h2>
        <p className="text-muted-foreground">
          Conoce a algunos de los especialistas que conforman nuestro equipo médico.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {doctors.map((d) => (
          <Link
            key={d.slug}
            to={`/especialidades#${d.slug}`}
            className="group"
          >
            <Card className="overflow-hidden rounded-3xl border-border hover:border-primary/30 hover:shadow-soft hover:-translate-y-1 transition-smooth h-full flex flex-col">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-secondary">
                <img
                  src={d.photo}
                  alt={`${d.doctor} — ${d.name}`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-background/90 backdrop-blur text-xs font-semibold text-primary">
                  {d.name}
                </div>
              </div>
              <div className="p-5 text-center flex-1 flex flex-col justify-center">
                <h3 className="font-bold text-base leading-tight">{d.doctor}</h3>
                <div className="inline-flex items-center justify-center gap-1 text-xs text-muted-foreground mt-2">
                  <BadgeCheck className="h-3.5 w-3.5 text-accent" />
                  {d.credentials}
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>
      <div className="mt-10 text-center">
        <Button asChild variant="outline" className="rounded-full border-primary/30 hover:bg-secondary">
          <Link to="/especialidades">
            Ver todos los médicos <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </div>
    </div>
  </section>
);

export default FeaturedDoctors;
