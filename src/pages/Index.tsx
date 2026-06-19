import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Activity, Ambulance, BrainCog, FlaskConical, Apple, Scissors,
  HeartPulse, Scan, Radiation, Droplet, DoorOpen, Phone, Mail,
  MapPin, Clock, Shield, Award, Users, BadgePlus, ArrowRight, Menu, X,
  CheckCircle2, Baby, Bone, Eye, Brain,
  Stethoscope, Flower2, ShieldPlus, Microscope,
} from "lucide-react";
import { useState } from "react";

import logoImg from "@/assets/logo.png";

import mriImg from "@/assets/mri-room.jpg";
import AppointmentForm from "@/components/AppointmentForm";
import SpecialtiesCarousel from "@/components/SpecialtiesCarousel";
import Testimonials from "@/components/Testimonials";
import AboutCarousel from "@/components/AboutCarousel";
import HowToBook from "@/components/HowToBook";
import FAQ from "@/components/FAQ";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import TrustBar from "@/components/TrustBar";
import FeaturedDoctors from "@/components/FeaturedDoctors";
import Blog from "@/components/Blog";
import MinsaSeal from "@/components/MinsaSeal";



import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { specialties as specialtiesData } from "@/data/specialties";

const SITE_URL = "https://trinidadtarapoto.lovable.app";
const HOME_TITLE = "Trinidad Tarapoto Especialidades Médicas | Clínica en Tarapoto";
const HOME_DESCRIPTION = "Clínica en Tarapoto con 12 especialidades médicas, emergencias 24/7, UCI, resonancia magnética, laboratorio y especialistas certificados. Reserva tu cita.";
const homeJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: "Trinidad Tarapoto Especialidades Médicas",
  url: SITE_URL,
  telephone: "+51942868247",
  address: { "@type": "PostalAddress", addressLocality: "Tarapoto", addressCountry: "PE" },
  medicalSpecialty: specialtiesData.map((s) => s.name),
  availableService: specialtiesData.map((s) => ({
    "@type": "MedicalProcedure",
    name: s.name,
    description: s.description,
  })),
};

const WHATSAPP_PHONE = "51942868247";
const WHATSAPP_MESSAGE = "Hola, quisiera separar una cita en Clínica Trinidad Tarapoto.";
const getWhatsAppUrl = () => {
  const text = encodeURIComponent(WHATSAPP_MESSAGE);
  if (typeof navigator !== "undefined" && /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)) {
    return `https://wa.me/${WHATSAPP_PHONE}?text=${text}`;
  }
  return `https://web.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${text}`;
};

const services = [
  { icon: Activity, title: "Emergencias 24/7", desc: "Atención inmediata las 24 horas, los 7 días de la semana." },
  { icon: Ambulance, title: "Ambulancia", desc: "Unidades equipadas según normas del MINSA." },
  { icon: BrainCog, title: "Consulta Externa", desc: "Más de 10 especialidades a tu disposición." },
  { icon: FlaskConical, title: "Laboratorio Clínico", desc: "Exámenes confiables con altos estándares." },
  { icon: Apple, title: "Nutrición", desc: "Programas para promover y recuperar tu salud." },
  { icon: Scissors, title: "Sala de Operaciones", desc: "Quirófanos modernos con tecnología avanzada." },
  { icon: HeartPulse, title: "Unidad de UCI", desc: "Cuidados intensivos con equipo especializado." },
  { icon: Scan, title: "Resonancia Magnética", desc: "Imágenes de alta resolución no invasivas." },
  { icon: Radiation, title: "Rayos X y Tomografías", desc: "Diagnóstico por imagen de precisión." },
  { icon: Droplet, title: "Banco de Sangre Tipo I", desc: "Suministro seguro y compatible." },
  { icon: DoorOpen, title: "Hospitalización", desc: "Habitaciones cómodas con cuidados continuos." },
  { icon: BadgePlus, title: "Farmacia", desc: "Amplia variedad de medicamentos garantizados." },
];

const specialties = [
  { name: "Medicina General", icon: ShieldPlus },
  { name: "Traumatología", icon: Bone },
  { name: "Pediatría", icon: Baby },
  { name: "Infectología", icon: Microscope },
  { name: "Cirugía General", icon: Scissors },
  { name: "Neurocirugía", icon: Brain },
  { name: "Ginecología", icon: Flower2 },
  { name: "Oftalmología", icon: Eye },
  { name: "Neurología", icon: Brain },
  { name: "Urología", icon: Droplet },
  { name: "Medicina Interna", icon: Stethoscope },
];

const stats = [
  { value: "20+", label: "Médicos Expertos" },
  { value: "12+", label: "Especialidades Médicas" },
  { value: "10+", label: "Años de Experiencia" },
  { value: "10+", label: "Servicios Médicos" },
];

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: "Inicio", href: "#inicio" },
    { label: "Servicios", href: "#servicios" },
    { label: "Especialidades", href: "#especialidades" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
  ];

 return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{HOME_TITLE}</title>
        <meta name="description" content={HOME_DESCRIPTION} />
        <link rel="canonical" href={SITE_URL + "/"} />
        <meta property="og:title" content={HOME_TITLE} />
        <meta property="og:description" content={HOME_DESCRIPTION} />
        <meta property="og:url" content={SITE_URL + "/"} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={HOME_TITLE} />
        <meta name="twitter:description" content={HOME_DESCRIPTION} />
        <script type="application/ld+json">{JSON.stringify(homeJsonLd)}</script>
      </Helmet>
      {/* Top bar */}
      <div className="hidden md:block bg-primary text-primary-foreground text-sm">
        <div className="container flex justify-between py-2">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> 942 868 247</span>
            <span className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> recepcion@trinidadtarapoto.com</span>
          </div>
          <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5" /> Atención 24 horas</span>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-lg border-b border-border">
        <div className="container flex items-center justify-between h-18 py-4">
          <a href="#inicio" className="flex items-center gap-3">
            <img src={logoImg} alt="Trinidad Tarapoto Especialidades Médicas" className="h-12 w-12 object-contain" />
            <div className="leading-tight">
              <div className="font-bold text-foreground">Trinidad Tarapoto</div>
              <div className="text-xs text-muted-foreground">Especialidades Médicas</div>
            </div>
          </a>
          <nav className="hidden lg:flex items-center gap-8">
            {navItems.map((it) => (
              <a key={it.href} href={it.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-smooth">
                {it.label}
              </a>
            ))}
          </nav>
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="outline" asChild className="rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
              <Link to="/agendar">Agendar Cita</Link>
            </Button>
            <Button variant="default" asChild className="bg-gradient-hero hover:opacity-95 rounded-full shadow-soft">
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                Separa tu cita <ArrowRight className="ml-1 h-4 w-4" />
              </a>
            </Button>
          </div>
          <button className="lg:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menú">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
        {menuOpen && (
          <div className="lg:hidden border-t border-border bg-background">
            <nav className="container flex flex-col py-4 gap-3">
              {navItems.map((it) => (
                <a key={it.href} href={it.href} onClick={() => setMenuOpen(false)} className="text-sm font-medium py-2">
                  {it.label}
                </a>
              ))}
              <Button asChild variant="outline" className="rounded-full border-primary text-primary">
                <Link to="/agendar" onClick={() => setMenuOpen(false)}>Agendar Cita</Link>
              </Button>
              <Button asChild className="bg-gradient-hero rounded-full">
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" onClick={() => setMenuOpen(false)}>Separa tu cita</a>
              </Button>
            </nav>
          </div>
        )}
      </header>

      {/* Trust bar */}
      <TrustBar />



      {/* About */}
      <section id="nosotros" className="py-20 lg:py-28 bg-gradient-soft">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative order-2 lg:order-1">
            <AboutCarousel />
            <div className="absolute -bottom-6 right-2 lg:right-12 bg-card rounded-2xl p-5 shadow-soft border border-border max-w-[220px] z-10">
              <div className="flex items-center gap-3">
                <Award className="h-8 w-8 text-accent" />
                <div>
                  <div className="font-bold text-2xl">+20</div>
                  <div className="text-xs text-muted-foreground">Médicos especialistas</div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 space-y-5">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider">Acerca de nosotros</div>
            <h2 className="text-3xl md:text-4xl font-bold">Tu centro médico de preferencia en San Martín</h2>
            <p className="text-muted-foreground">
              Somos una institución comprometida con la mejora de la salud de la población San Martinense, anteponiendo
              la atención y calidad del servicio bajo principios bioéticos.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {[
                "Médicos altamente calificados",
                "Infraestructura moderna",
                "Enfoque ético y humano",
                "Diversidad de servicios",
              ].map((f) => (
                <div key={f} className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-sm">{f}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Button size="lg" asChild className="bg-gradient-hero hover:opacity-95 rounded-full shadow-glow">
                <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                  Separa tu cita <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-primary/20 hover:bg-secondary">
                <Phone className="mr-2 h-4 w-4" /> 942 868 247
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}

      <section className="py-12 bg-card border-y border-border">
        <div className="container grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((s) => (
            <div key={s.label} className="text-center bg-secondary rounded-2xl p-6">
              <div className="text-4xl md:text-5xl font-extrabold tracking-tight text-primary">{s.value}</div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Specialties Carousel */}
      <SpecialtiesCarousel />

      {/* How to book */}
      <HowToBook />

      {/* Testimonials */}
      <Testimonials />


      {/* Services */}
      <section id="servicios" className="py-20 lg:py-28">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Nuestros Servicios</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Todo lo que necesitas en un solo lugar</h2>
            <p className="text-muted-foreground">
              Equipamiento conforme a las normas del Ministerio de Salud, atendido por profesionales altamente capacitados.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {services.map((s) => (
              <Card key={s.title} className="group p-6 rounded-2xl border-border hover:border-primary/30 hover:shadow-soft transition-smooth cursor-pointer">
                <div className="h-12 w-12 rounded-xl bg-secondary group-hover:bg-gradient-hero grid place-items-center mb-4 transition-smooth">
                  <s.icon className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-smooth" />
                </div>
                <h3 className="font-semibold mb-1.5">{s.title}</h3>
                <p className="text-sm text-muted-foreground">{s.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>


      {/* Featured Doctors */}
      <FeaturedDoctors />

      {/* Specialties */}
      <section id="especialidades" className="py-20 lg:py-28">

        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">Especialidades</div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Nuestro equipo asistencial</h2>
            <p className="text-muted-foreground">
              Estamos comprometidos con usted, para brindarle un trato profesional, cálido y personalizado.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {specialties.map((sp) => (
              <Link
                key={sp.name}
                to="/especialidades"
                className="px-5 py-4 rounded-xl border border-border bg-card hover:bg-secondary hover:border-primary/30 transition-smooth flex items-center gap-3"
              >
                <sp.icon className="h-4 w-4 text-primary" />
                <span className="font-medium text-sm">{sp.name}</span>
                <ArrowRight className="h-4 w-4 ml-auto text-muted-foreground" />
              </Link>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Button asChild variant="outline" className="rounded-full border-primary/30 hover:bg-secondary">
              <Link to="/especialidades">
                Ver perfiles de los médicos <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* MRI feature */}
      <section className="py-20 lg:py-28 bg-card">
        <div className="container grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-5">
            <div className="text-sm font-semibold text-accent uppercase tracking-wider">Tecnología de vanguardia</div>
            <h2 className="text-3xl md:text-4xl font-bold">Resonancia Magnética y diagnóstico por imágenes</h2>
            <p className="text-muted-foreground">
              Nuestro resonador médico utiliza campos magnéticos y ondas de radio para generar imágenes de alta resolución
              de órganos, tejidos y estructuras internas, garantizando diagnósticos precisos y no invasivos.
            </p>
            <div className="space-y-3">
              {["Equipo de última generación", "Técnica no invasiva", "Resultados confiables y rápidos"].map((f) => (
                <div key={f} className="flex items-center gap-3">
                  <div className="h-6 w-6 rounded-full bg-gradient-accent grid place-items-center">
                    <CheckCircle2 className="h-3.5 w-3.5 text-accent-foreground" />
                  </div>
                  <span>{f}</span>
                </div>
              ))}
            </div>
          </div>
          <img
            src={mriImg}
            alt="Sala de resonancia magnética"
            loading="lazy"
            width={1280}
            height={896}
            className="rounded-3xl shadow-soft object-cover w-full aspect-[4/3]"
          />
        </div>
      </section>

      {/* Blog */}
      <Blog />


      {/* FAQ */}
      <FAQ />

      {/* CTA */}
      <section id="contacto" className="py-20 lg:py-28">

        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-hero p-10 lg:p-16 shadow-glow">
            <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary-foreground/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-10 items-center text-primary-foreground">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">¿Listo para agendar tu cita?</h2>
                <p className="opacity-90 mb-6 max-w-md">
                  Reserva una consulta con nuestros especialistas. Estamos disponibles las 24 horas para atenderte.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3"><Phone className="h-5 w-5" /> 942 868 247</div>
                  <div className="flex items-center gap-3"><Mail className="h-5 w-5" /> recepcion@trinidadtarapoto.com</div>
                  <div className="flex items-center gap-3"><MapPin className="h-5 w-5" /> Tarapoto, San Martín – Perú</div>
                </div>
              </div>
              <Card className="p-6 rounded-2xl bg-card text-card-foreground border-0 shadow-card">
                <h3 className="font-bold text-xl mb-4">Solicita tu cita</h3>
                <AppointmentForm />
              </Card>
            </div>
          </div>

          {/* MINSA / certifications seal */}
          <MinsaSeal />

          {/* Map */}
          <div className="mt-12 rounded-3xl overflow-hidden shadow-card border border-border">
            <iframe
              title="Ubicación Clínica Trinidad Tarapoto"
              src="https://www.google.com/maps?q=Cl%C3%ADnica+Trinidad+Tarapoto&output=embed"
              width="100%"
              height="400"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full border-0"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12">
        <div className="container grid md:grid-cols-4 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <img src={logoImg} alt="Trinidad Tarapoto" className="h-10 w-10 object-contain bg-white rounded-lg p-1" />
              <span className="font-bold">Trinidad Tarapoto</span>
            </div>
            <p className="text-sm opacity-70">Centro médico especializado comprometido con tu salud.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Enlaces</h4>
            <ul className="space-y-2 text-sm opacity-70">
              {navItems.map((it) => <li key={it.href}><a href={it.href} className="hover:opacity-100">{it.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Servicios</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>Emergencias 24/7</li><li>Hospitalización</li><li>Resonancia Magnética</li><li>Laboratorio</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Contacto</h4>
            <ul className="space-y-2 text-sm opacity-70">
              <li>942 868 247</li>
              <li>recepcion@trinidadtarapoto.com</li>
              <li>Tarapoto, San Martín</li>
            </ul>
          </div>
        </div>
        <div className="container mt-10 pt-6 border-t border-background/10 text-sm opacity-60 text-center">
          © {new Date().getFullYear()} Trinidad Tarapoto Especialidades Médicas. Todos los derechos reservados.
        </div>
      </footer>

      <WhatsAppFloat />
    </div>
  );
};

export default Index;
