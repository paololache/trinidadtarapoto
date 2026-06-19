import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, ArrowRight, CheckCircle2, GraduationCap, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { specialties } from "@/data/specialties";
import logoImg from "@/assets/logo.png";
import hospitalBg from "@/assets/hospital-bg.jpg";

const SITE_URL = "https://trinidadtarapoto.lovable.app";
const PAGE_URL = `${SITE_URL}/especialidades`;
const PAGE_TITLE = "Especialistas y Especialidades Médicas | Trinidad Tarapoto";
const PAGE_DESCRIPTION = "Conoce a los médicos especialistas de Trinidad Tarapoto: traumatología, pediatría, neurocirugía, cardiología, ginecología, oftalmología y más. Reserva tu cita.";
const doctorsJsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: [] as Array<Record<string, unknown>>,
};

const WHATSAPP_PHONE = "51942868247";
const buildWhatsAppUrl = (specialty: string) => {
  const text = encodeURIComponent(
    `Hola, quisiera separar una cita en ${specialty} en Clínica Trinidad Tarapoto.`,
  );
  if (typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) {
    return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
  }
  return `https://web.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${text}`;
};

const Especialidades = () => {
  doctorsJsonLd.itemListElement = specialties.map((sp, idx) => ({
    "@type": "ListItem",
    position: idx + 1,
    item: {
      "@type": "Physician",
      name: sp.doctor,
      medicalSpecialty: sp.name,
      description: sp.description,
      identifier: sp.credentials,
      image: `${SITE_URL}${sp.photo}`,
      url: `${PAGE_URL}#${sp.slug}`,
      worksFor: {
        "@type": "MedicalClinic",
        name: "Trinidad Tarapoto Especialidades Médicas",
        url: SITE_URL,
      },
    },
  }));
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{PAGE_TITLE}</title>
        <meta name="description" content={PAGE_DESCRIPTION} />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content={PAGE_TITLE} />
        <meta property="og:description" content={PAGE_DESCRIPTION} />
        <meta property="og:url" content={PAGE_URL} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={PAGE_TITLE} />
        <meta name="twitter:description" content={PAGE_DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(doctorsJsonLd)}</script>
      </Helmet>
      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoImg} alt="Trinidad Tarapoto" className="h-10 w-10 object-contain" />
            <div className="leading-tight">
              <div className="font-bold">Trinidad Tarapoto</div>
              <div className="text-xs text-muted-foreground">Especialidades Médicas</div>
            </div>
          </Link>
          <Button variant="ghost" asChild className="rounded-full">
            <Link to="/#especialidades">
              <ArrowLeft className="mr-2 h-4 w-4" /> Volver
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-gradient-soft py-16 lg:py-20">
        <div className="container max-w-3xl text-center space-y-4">
          <div className="text-sm font-semibold text-primary uppercase tracking-wider">
            Equipo médico
          </div>
          <h1 className="text-4xl md:text-5xl font-bold leading-tight">
            Conoce a nuestros especialistas
          </h1>
          <p className="text-muted-foreground text-lg">
            Médicos certificados y comprometidos con tu bienestar en cada una de nuestras 12 especialidades.
          </p>
        </div>
      </section>

      {/* Doctors grid */}
      <section className="py-16 lg:py-20">
        <div className="container space-y-12">
          {specialties.map((sp, idx) => {
            const Icon = sp.icon;
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={sp.slug}
                id={sp.slug}
                className="relative grid lg:grid-cols-2 gap-8 lg:gap-12 items-center rounded-3xl border border-border p-6 md:p-10 shadow-card overflow-hidden"
                style={{ backgroundImage: `url(${hospitalBg})`, backgroundSize: "cover", backgroundPosition: "center" }}
              >
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" aria-hidden="true" />
                <div className={`relative z-10 ${isReversed ? "lg:order-2" : ""}`}>
                  <div className="absolute -inset-3 bg-gradient-hero opacity-20 blur-3xl rounded-full" />
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/5] w-full">
                    <img
                      src={sp.photo}
                      alt={`${sp.doctor} — Especialista en ${sp.name}`}
                      width={768}
                      height={960}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="relative z-10 space-y-5">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                    <Icon className="h-4 w-4 text-primary" />
                    {sp.name}
                  </div>
                  <div>
                    <h2 className="text-2xl md:text-3xl font-bold">{sp.doctor}</h2>
                    <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-1">
                        <GraduationCap className="h-4 w-4 text-primary" /> {sp.credentials}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Award className="h-4 w-4 text-primary" /> {sp.experience}
                      </span>
                    </div>
                  </div>
                  <p className="text-muted-foreground">{sp.description}</p>
                  <ul className="grid sm:grid-cols-2 gap-2">
                    {sp.services.map((s) => (
                      <li key={s} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                  <Button asChild className="bg-gradient-hero hover:opacity-95 rounded-full shadow-soft">
                    <a href={buildWhatsAppUrl(sp.name)} target="_blank" rel="noopener noreferrer">
                      Separa tu cita <ArrowRight className="ml-2 h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">
        © {new Date().getFullYear()} Trinidad Tarapoto Especialidades Médicas.
      </footer>
    </div>
  );
};

export default Especialidades;
