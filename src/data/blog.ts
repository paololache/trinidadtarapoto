import prevencionCardio from "@/assets/blog/prevencion-cardio.jpg";
import vacunas from "@/assets/blog/vacunas.jpg";
import chequeoAnual from "@/assets/blog/chequeo-anual.jpg";
import clinicaTarapoto from "@/assets/blog/clinica-tarapoto.jpg";
import staffMedico from "@/assets/blog/staff-medico.jpg";
import resonancia from "@/assets/blog/resonancia.jpg";
import maternidad from "@/assets/blog/maternidad.jpg";
import emergencias from "@/assets/blog/emergencias.jpg";
import nutricion from "@/assets/blog/nutricion.jpg";
import telemedicina from "@/assets/blog/telemedicina.jpg";

export type BlogPost = {
  slug: string;
  img: string;
  tag: string;
  date: string;
  read: string;
  title: string;
  excerpt: string;
  content: string[];
  real?: boolean;
};

export const posts: BlogPost[] = [
  {
    slug: "trinidad-tarapoto-experiencia-atencion-calidad",
    img: clinicaTarapoto,
    tag: "Institucional",
    date: "20 May 2026",
    read: "4 min",
    real: true,
    title: "Trinidad & Especialidades Médicas: una institución con vasta experiencia en San Martín",
    excerpt:
      "Conoce la trayectoria de nuestra clínica en Tarapoto, comprometida con la salud de la población San Martinense bajo los principios bioéticos de la medicina.",
    content: [
      "Trinidad & Especialidades Médicas es una institución con vasta experiencia brindando atención de calidad en la región San Martín. Contamos con personal de salud experimentado y comprometido con la mejora de la salud de la población San Martinense.",
      "Anteponemos ante todo principio la atención y calidad del servicio, enfocados en los principios bioéticos de la medicina de no hacer daño, orientados a la promoción y prevención de la salud.",
      "Nuestra sede se encuentra en Pasaje Las Mesetas N°112, frente a la Concha Acústica de Tarapoto, donde recibimos diariamente a pacientes que confían en nuestro equipo médico para el cuidado de su salud y la de su familia.",
    ],
  },
  {
    slug: "staff-medico-especialistas-trinidad",
    img: staffMedico,
    tag: "Nuestro equipo",
    date: "08 May 2026",
    read: "5 min",
    real: true,
    title: "Conoce a nuestro Staff Médico: especialistas comprometidos con tu salud",
    excerpt:
      "Otorrinolaringología, Neurología, Ginecología, Medicina Interna y Cirugía General: presentamos a los médicos que respaldan cada consulta en Trinidad Tarapoto.",
    content: [
      "Nuestro compromiso siempre será velar por su buena salud. Por eso, dedicados a brindarle calidad en sus atenciones, venimos sumando nuevos servicios para acompañarlo en cada etapa.",
      "Entre nuestros especialistas se encuentran el Dr. Rolfe Ramírez (Otorrinolaringología), el Dr. Víctor Alvino (Neurología), el Dr. Víctor Piña (Ginecología), el Dr. Juan Cisneros (Medicina Interna) y el Dr. Carlos Mego (Cirugía General), entre otros profesionales certificados.",
      "Cada uno de nuestros médicos cuenta con registro CMP vigente y años de experiencia clínica, lo que garantiza un diagnóstico preciso y un tratamiento personalizado para cada paciente.",
    ],
  },
  {
    slug: "especialidades-medicas-tarapoto",
    img: chequeoAnual,
    tag: "Especialidades",
    date: "22 Abr 2026",
    read: "4 min",
    real: true,
    title: "Nuestras especialidades médicas: atención integral en un solo lugar",
    excerpt:
      "Desde Medicina General hasta Anestesiología, conoce el abanico de especialidades que ofrecemos para cuidar la salud de toda tu familia.",
    content: [
      "Nuestro personal capacitado te brinda atenciones de calidad, con valores y actitudes que nos ayudan a desarrollar un buen trato al paciente, buscando siempre tu comodidad y confianza.",
      "La Medicina General constituye el primer nivel de atención médica y es imprescindible para la prevención, detección y tratamiento de enfermedades comunes en niños, adultos y adultos mayores.",
      "Además contamos con especialidades como Anestesiología, Cirugía General, Ginecología, Neurología, Otorrinolaringología y Medicina Interna, garantizando un manejo multidisciplinario para cada caso.",
    ],
  },
  {
    slug: "clasificacion-minsa-centro-medico-trinidad",
    img: emergencias,
    tag: "Certificación MINSA",
    date: "03 Abr 2026",
    read: "3 min",
    real: true,
    title: "Centro Médico clasificado por el MINSA con camas de internamiento",
    excerpt:
      "Trinidad & Especialidades Médicas está reconocida por el Ministerio de Salud como Centro de Salud con Camas de Internamiento, bajo la DISA San Martín.",
    content: [
      "Trinidad & Especialidades Médicas se localiza en Tarapoto, provincia de San Martín, en el departamento de San Martín, y pertenece a la Dirección de Salud DISA San Martín.",
      "El Ministerio de Salud (MINSA) clasifica nuestro establecimiento como Centro de Salud con Camas de Internamiento, lo que respalda nuestra capacidad para brindar hospitalización, observación y procedimientos que requieren permanencia del paciente.",
      "Esta categorización confirma el cumplimiento de los estándares sanitarios exigidos por el MINSA y refuerza la confianza de nuestros pacientes y sus familias.",
    ],
  },
  {
    slug: "5-habitos-prevenir-enfermedades-cronicas",
    img: prevencionCardio,
    tag: "Prevención",
    date: "18 Mar 2026",
    read: "4 min",
    title: "5 hábitos clave para prevenir enfermedades crónicas",
    excerpt:
      "Pequeños cambios diarios pueden reducir significativamente tu riesgo cardiovascular y metabólico. Te contamos cuáles son los más efectivos.",
    content: [
      "Las enfermedades crónicas como la hipertensión y la diabetes pueden prevenirse en gran medida con cambios sostenidos en el estilo de vida.",
      "Mantén una alimentación balanceada, realiza al menos 150 minutos de actividad física semanal, controla tu peso, evita el tabaco y limita el consumo de alcohol.",
      "Complementa estos hábitos con chequeos médicos anuales para detectar a tiempo cualquier alteración y recibir tratamiento oportuno.",
    ],
  },
  {
    slug: "calendario-vacunacion-2026",
    img: vacunas,
    tag: "Vacunas",
    date: "02 Mar 2026",
    read: "3 min",
    title: "Calendario de vacunación 2026 para niños y adultos",
    excerpt:
      "Conoce las vacunas recomendadas en cada etapa de la vida y cuándo deben aplicarse para mantener a tu familia protegida.",
    content: [
      "La vacunación es una de las intervenciones de salud pública más efectivas y seguras para prevenir enfermedades infecciosas.",
      "Los niños deben completar el esquema nacional desde el nacimiento, mientras que los adultos requieren refuerzos periódicos contra influenza, tétanos, neumococo y hepatitis B.",
      "Adultos mayores y pacientes con enfermedades crónicas tienen indicaciones especiales: consulta con tu médico para personalizar tu calendario.",
    ],
  },
  {
    slug: "por-que-hacerte-chequeo-anual",
    img: chequeoAnual,
    tag: "Chequeos",
    date: "15 Feb 2026",
    read: "5 min",
    title: "¿Por qué hacerte un chequeo médico anual?",
    excerpt:
      "Detectar a tiempo es la mejor forma de cuidar tu salud. Te contamos qué incluye un chequeo preventivo y por qué importa hacerlo cada año.",
    content: [
      "Un chequeo anual permite identificar factores de riesgo antes de que se conviertan en enfermedades sintomáticas.",
      "Incluye evaluación clínica, análisis de sangre, perfil lipídico, glucosa, presión arterial y, según la edad, estudios complementarios como electrocardiograma o ecografía.",
      "Hablar con un médico de confianza te ayudará a interpretar resultados y planificar acciones concretas para mejorar tu calidad de vida.",
    ],
  },
  {
    slug: "resonancia-magnetica-cuando-se-indica",
    img: resonancia,
    tag: "Diagnóstico por imagen",
    date: "30 Ene 2026",
    read: "4 min",
    title: "Resonancia magnética: cuándo se indica y qué esperar",
    excerpt:
      "La resonancia magnética es un examen no invasivo que ofrece imágenes de alta resolución sin radiación. Conoce sus principales indicaciones.",
    content: [
      "La resonancia magnética (RM) utiliza campos magnéticos para generar imágenes detalladas de órganos, tejidos blandos, articulaciones y sistema nervioso.",
      "Se indica con frecuencia para estudiar lesiones de rodilla, hombro, columna vertebral, cerebro y abdomen, así como en seguimiento oncológico.",
      "El examen es indoloro y no utiliza radiación ionizante. Solo requiere informar al técnico si tienes prótesis metálicas, marcapasos o implantes.",
    ],
  },
  {
    slug: "control-prenatal-paquete-materno",
    img: maternidad,
    tag: "Maternidad",
    date: "12 Ene 2026",
    read: "5 min",
    title: "Control prenatal: cuidados esenciales en cada trimestre",
    excerpt:
      "El acompañamiento médico durante el embarazo es clave para la salud de la madre y el bebé. Te explicamos qué incluye en cada etapa.",
    content: [
      "El control prenatal debe iniciarse apenas se confirme el embarazo. En el primer trimestre se realizan análisis básicos, ecografía y evaluación del riesgo obstétrico.",
      "Durante el segundo trimestre se profundiza en estudios morfológicos del bebé y se vigilan parámetros maternos como presión arterial y glucosa.",
      "El tercer trimestre se centra en preparar el parto: monitoreo fetal, control de movimientos y educación sobre lactancia y posparto.",
    ],
  },
  {
    slug: "emergencias-cuando-acudir",
    img: emergencias,
    tag: "Emergencias",
    date: "20 Dic 2025",
    read: "3 min",
    title: "Emergencias 24/7: ¿cuándo acudir de inmediato?",
    excerpt:
      "Reconocer una emergencia médica a tiempo puede salvar vidas. Conoce las señales que requieren atención inmediata en nuestro servicio de urgencias.",
    content: [
      "Dolor torácico intenso, dificultad respiratoria, pérdida de conciencia, sangrado abundante o signos de accidente cerebrovascular son motivos para acudir de inmediato a Emergencias.",
      "En niños, presta atención a fiebre muy alta persistente, deshidratación, convulsiones o dificultad para respirar.",
      "Nuestro servicio de Emergencias atiende las 24 horas, los 7 días de la semana, con personal capacitado y equipamiento listo para responder.",
    ],
  },
];
