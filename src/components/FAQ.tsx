import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "¿Cuáles son los horarios de atención?",
    a: "Nuestra emergencia atiende las 24 horas, los 365 días del año. La consulta externa atiende de lunes a sábado de 8:00 a.m. a 8:00 p.m.",
  },
  {
    q: "¿Qué aseguradoras y convenios aceptan?",
    a: "Trabajamos con las principales aseguradoras del país y convenios corporativos. Te recomendamos confirmar la cobertura llamando al 942 868 247 antes de tu cita.",
  },
  {
    q: "¿Cómo puedo agendar una cita?",
    a: "Puedes reservar por WhatsApp, llamando al 942 868 247 o desde nuestro formulario de agendamiento en línea. Recibirás una confirmación inmediata.",
  },
  {
    q: "¿Cuentan con estacionamiento?",
    a: "Sí, contamos con estacionamiento para pacientes y visitantes en nuestra sede de Tarapoto.",
  },
  {
    q: "¿Qué formas de pago aceptan?",
    a: "Aceptamos efectivo, tarjetas de débito y crédito (Visa, Mastercard), Yape, Plin y transferencias bancarias.",
  },
  {
    q: "¿Atienden a niños y adultos mayores?",
    a: "Sí, contamos con pediatría, geriatría y especialidades para todas las etapas de la vida.",
  },
];

const FAQ = () => (
  <section id="faq" className="py-20 lg:py-28 bg-gradient-soft">
    <div className="container max-w-3xl">
      <div className="text-center mb-12">
        <div className="text-sm font-semibold text-primary uppercase tracking-wider mb-3">
          Preguntas frecuentes
        </div>
        <h2 className="text-3xl md:text-4xl font-bold mb-3">Resolvemos tus dudas</h2>
        <p className="text-muted-foreground">
          Todo lo que necesitas saber antes de visitarnos.
        </p>
      </div>
      <Accordion type="single" collapsible className="w-full space-y-3">
        {faqs.map((f, i) => (
          <AccordionItem
            key={i}
            value={`item-${i}`}
            className="bg-card border border-border rounded-2xl px-5 shadow-card"
          >
            <AccordionTrigger className="text-left font-semibold hover:no-underline">
              {f.q}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {f.a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  </section>
);

export default FAQ;
