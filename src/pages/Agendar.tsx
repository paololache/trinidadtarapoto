import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, Phone, Clock, MapPin } from "lucide-react";
import AppointmentForm from "@/components/appointment/AppointmentForm";
import logoImg from "@/assets/logo.png";

const SITE_URL = "https://trinidadtarapoto.lovable.app";
const TITLE = "Agendar Cita | Trinidad Tarapoto Especialidades Médicas";
const DESCRIPTION =
  "Solicita tu cita médica en Trinidad Tarapoto. Elige especialidad, fecha y turno. Te confirmamos en menos de 2 horas.";

export default function Agendar() {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{TITLE}</title>
        <meta name="description" content={DESCRIPTION} />
        <link rel="canonical" href={`${SITE_URL}/agendar`} />
        <meta property="og:title" content={TITLE} />
        <meta property="og:description" content={DESCRIPTION} />
      </Helmet>

      <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-lg border-b border-border">
        <div className="container flex items-center justify-between h-18 py-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={logoImg} alt="Trinidad Tarapoto" className="h-12 w-12 object-contain" />
            <div className="leading-tight">
              <div className="font-bold text-foreground">Trinidad Tarapoto</div>
              <div className="text-xs text-muted-foreground">Especialidades Médicas</div>
            </div>
          </Link>
          <Link
            to="/"
            className="text-sm font-medium text-foreground/80 hover:text-primary transition-smooth flex items-center gap-1"
          >
            <ArrowLeft className="h-4 w-4" /> Volver al inicio
          </Link>
        </div>
      </header>

      <main className="container py-12 lg:py-16">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10 space-y-3">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider">
              Reserva tu atención
            </span>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground">
              Agenda tu cita médica
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Completa el formulario y nuestro equipo te contactará en menos de 2 horas para
              confirmar tu cita.
            </p>
          </div>

          <div className="grid lg:grid-cols-[1fr_320px] gap-8">
            <div className="bg-card rounded-2xl border border-border shadow-soft p-6 md:p-8">
              <AppointmentForm />
            </div>

            <aside className="space-y-4">
              <div className="rounded-2xl bg-gradient-soft border border-border p-6 space-y-4">
                <h2 className="font-bold text-lg text-foreground">Necesitas ayuda</h2>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">942 868 247</div>
                      <div className="text-muted-foreground">Llámanos directamente</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Atención 24 horas</div>
                      <div className="text-muted-foreground">Emergencias todos los días</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="h-4 w-4 text-primary mt-0.5" />
                    <div>
                      <div className="font-medium text-foreground">Tarapoto, San Martín</div>
                      <div className="text-muted-foreground">Perú</div>
                    </div>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
    </div>
  );
}
