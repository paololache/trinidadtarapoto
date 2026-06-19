import {
  Baby, Bone, Ear, Eye, Brain, Droplet, Heart,
  HeartPulse, Stethoscope, Flower2, ShieldPlus,
  Microscope, Scissors, PersonStanding,
  type LucideIcon,
} from "lucide-react";
import medicinaGeneral from "@/assets/doctors/medicina-general.png";
import traumatologia2 from "@/assets/doctors/traumatologia-2.png";
import traumatologia3 from "@/assets/doctors/traumatologia-3.png";
import pediatria2 from "@/assets/doctors/pediatria-2.png";
import infectologia from "@/assets/doctors/infectologia.png";
import cirugiaGeneral from "@/assets/doctors/cirugia-general.png";
import medicinaGeneral2 from "@/assets/doctors/medicina-general-2.png";
import cirugiaGeneral2 from "@/assets/doctors/cirugia-general-2.png";
import neurocirugia from "@/assets/doctors/neurocirugia.png";
import ginecologia2 from "@/assets/doctors/ginecologia-2.png";
import oftalmologia2 from "@/assets/doctors/oftalmologia-2.png";
import psiquiatriaTuesta from "@/assets/doctors-new/psiquiatria-tuesta.png";
import cardiologiaChong from "@/assets/doctors-new/cardiologia-chong.png";
import cirugiaFuentes from "@/assets/doctors-new/cirugia-fuentes.png";
import cirugiaPediatricaChincha from "@/assets/doctors-new/cirugia-pediatrica-chincha.png";
import geriatriaTuesta from "@/assets/doctors-new/geriatria-tuesta.png";
import urologiaElguera from "@/assets/doctors-new/urologia-elguera.png";
import medicinaIntensivaTinedo from "@/assets/doctors-new/medicina-intensiva-tinedo.png";
import traumatologiaQuillas from "@/assets/doctors-new/traumatologia-quillas.png";
import pediatria3 from "@/assets/doctors/pediatria-3.png";
import neurologia2 from "@/assets/doctors/neurologia-2.png";
import urologia2 from "@/assets/doctors/urologia-2.png";
import medicinaInterna from "@/assets/doctors/medicina-interna.png";

export type Specialty = {
  slug: string;
  name: string;
  icon: LucideIcon;
  doctor: string;
  credentials: string;
  experience: string;
  photo: string;
  description: string;
  services: string[];
};

export const specialties: Specialty[] = [
  {
    slug: "otorrinolaringologia",
    name: "Otorrinolaringología",
    icon: Ear,
    doctor: "Dr. Rolfe Ramírez López",
    credentials: "CMP 38421",
    experience: "15 años de experiencia",
    photo: medicinaGeneral,
    description:
      "Especialista en otorrinolaringología, dedicado al diagnóstico y tratamiento integral de enfermedades del oído, nariz y garganta con atención cercana y profesional.",
    services: ["Consulta otorrinolaringológica", "Audiometrías", "Tratamiento de sinusitis", "Vértigo y mareos"],
  },
  {
    slug: "traumatologia-2",
    name: "Traumatología",
    icon: Bone,
    doctor: "Dr. William Alexei Porres Varona",
    credentials: "CMP 49215 · RNE 19987",
    experience: "11 años de experiencia",
    photo: traumatologia2,
    description:
      "Especialista en traumatología y ortopedia, dedicado al diagnóstico y tratamiento de lesiones óseas, articulares y deportivas con un enfoque humano y profesional.",
    services: ["Cirugía ortopédica", "Lesiones deportivas", "Rehabilitación", "Traumatismos"],
  },
  {
    slug: "pediatria-2",
    name: "Pediatría",
    icon: Baby,
    doctor: "Dra. Hypathia Requejo Cardozo",
    credentials: "CMP 53210 · RNE 22456",
    experience: "10 años de experiencia",
    photo: pediatria2,
    description:
      "Pediatra dedicada al cuidado integral de bebés, niños y adolescentes, con un trato cálido, cercano y profesional.",
    services: ["Control de niño sano", "Vacunación", "Pediatría general", "Crecimiento y desarrollo"],
  },
  {
    slug: "infectologia",
    name: "Infectología",
    icon: Microscope,
    doctor: "Dr. Luis Gerardo Pacheco Chávez",
    credentials: "CMP 31245 · RNE 14876",
    experience: "20 años de experiencia",
    photo: infectologia,
    description:
      "Especialista en diagnóstico y tratamiento de enfermedades infecciosas, con amplia experiencia en manejo clínico y prevención.",
    services: ["Enfermedades tropicales", "VIH/SIDA", "Tuberculosis", "Infecciones intrahospitalarias"],
  },
  {
    slug: "traumatologia-3",
    name: "Traumatología",
    icon: Bone,
    doctor: "Dr. Daniel Rodolfo Montánchez Salamanca",
    credentials: "CMP 50432 · RNE 20654",
    experience: "9 años de experiencia",
    photo: traumatologia3,
    description:
      "Traumatólogo enfocado en el tratamiento de lesiones musculoesqueléticas, con un enfoque moderno y orientado a la recuperación funcional del paciente.",
    services: ["Fracturas y luxaciones", "Lesiones deportivas", "Cirugía ortopédica", "Rehabilitación"],
  },
  {
    slug: "cirugia-general",
    name: "Cirugía General",
    icon: Scissors,
    doctor: "Dr. Carlos Javier Mego Sila",
    credentials: "CMP 36210 · RNE 16789",
    experience: "18 años de experiencia",
    photo: cirugiaGeneral,
    description:
      "Cirujano general con amplia trayectoria en procedimientos quirúrgicos abiertos y mínimamente invasivos para el tratamiento integral del paciente.",
    services: ["Cirugía laparoscópica", "Vesícula y vías biliares", "Hernias", "Cirugía abdominal"],
  },
  {
    slug: "medicina-general-2",
    name: "Medicina General",
    icon: ShieldPlus,
    doctor: "Dr. José Ernesto Rodolfo Alcántara Ramírez",
    credentials: "CMP 42189 · Director Médico",
    experience: "12 años de experiencia",
    photo: medicinaGeneral2,
    description:
      "Director Médico de Trinidad Tarapoto. Médico general con enfoque integral en la atención del paciente, brindando diagnóstico oportuno, tratamiento personalizado y orientación preventiva para toda la familia.",
    services: ["Consulta general", "Chequeo preventivo", "Control de enfermedades crónicas", "Certificados médicos"],
  },
  {
    slug: "cirugia-general-2",
    name: "Cirugía General",
    icon: Scissors,
    doctor: "Dr. Hugo Armando Gatica Flores",
    credentials: "CMP 39876 · RNE 17234",
    experience: "15 años de experiencia",
    photo: cirugiaGeneral2,
    description:
      "Cirujano general dedicado al tratamiento quirúrgico integral del paciente, con experiencia en procedimientos abiertos y laparoscópicos, brindando atención cercana y profesional.",
    services: ["Cirugía laparoscópica", "Vesícula y vías biliares", "Hernias", "Cirugía abdominal"],
  },
  {
    slug: "neurocirugia",
    name: "Neurocirugía",
    icon: Brain,
    doctor: "Dr. Jasmany Corimayta Gutiérrez",
    credentials: "CMP 54321 · RNE 23012",
    experience: "10 años de experiencia",
    photo: neurocirugia,
    description:
      "Neurocirujano especializado en el diagnóstico y tratamiento quirúrgico de patologías del sistema nervioso central y periférico, con enfoque moderno y mínimamente invasivo.",
    services: ["Cirugía de columna", "Tumores cerebrales", "Traumatismo craneoencefálico", "Hernias de disco"],
  },
  {
    slug: "psiquiatria",
    name: "Psiquiatría",
    icon: HeartPulse,
    doctor: "Dr. Jorge Tuesta Nole",
    credentials: "CMP 45876 · RNE 18432",
    experience: "14 años de experiencia",
    photo: psiquiatriaTuesta,
    description:
      "Médico psiquiatra dedicado a la salud mental integral, con enfoque en evaluación, diagnóstico y tratamiento de trastornos emocionales y del comportamiento en adolescentes y adultos.",
    services: ["Ansiedad y depresión", "Trastornos del sueño", "Evaluación psiquiátrica", "Terapia farmacológica"],
  },
  {
    slug: "ginecologia-2",
    name: "Ginecología",
    icon: Flower2,
    doctor: "Dr. Víctor Piña Rodríguez",
    credentials: "CMP 50876 · RNE 20987",
    experience: "10 años de experiencia",
    photo: ginecologia2,
    description:
      "Ginecólogo dedicado al cuidado integral de la salud femenina, con atención cercana, preventiva y especializada en cada etapa de la vida.",
    services: ["Control ginecológico", "Papanicolau", "Ecografía pélvica", "Planificación familiar"],
  },
  {
    slug: "oftalmologia-2",
    name: "Oftalmología",
    icon: Eye,
    doctor: "Dr. Jhon Villafuerte Panduro",
    credentials: "CMP 46598 · RNE 18876",
    experience: "13 años de experiencia",
    photo: oftalmologia2,
    description:
      "Oftalmólogo con amplia experiencia en el diagnóstico y tratamiento de enfermedades visuales, utilizando tecnología de última generación para el cuidado integral de la visión.",
    services: ["Examen visual completo", "Cirugía de catarata", "Fondo de ojo", "Control de glaucoma"],
  },
  {
    slug: "pediatria-3",
    name: "Pediatría",
    icon: Baby,
    doctor: "Dra. Mirtha Huayanca Navarro",
    credentials: "CMP 41023 · RNE 17654",
    experience: "16 años de experiencia",
    photo: pediatria3,
    description:
      "Pediatra con amplia trayectoria en la atención integral de bebés, niños y adolescentes, brindando un cuidado cálido, preventivo y personalizado.",
    services: ["Control de niño sano", "Vacunación", "Pediatría general", "Crecimiento y desarrollo"],
  },
  {
    slug: "neurologia-2",
    name: "Neurología",
    icon: Brain,
    doctor: "Dr. Víctor Guido Alvino Neyra",
    credentials: "CMP 38912 · RNE 17098",
    experience: "15 años de experiencia",
    photo: neurologia2,
    description:
      "Neurólogo con amplia experiencia en el diagnóstico y tratamiento de enfermedades del sistema nervioso, brindando atención cercana y especializada a cada paciente.",
    services: ["Migrañas y cefaleas", "Epilepsia", "Trastornos del sueño", "Evaluación cognitiva"],
  },
  {
    slug: "urologia-2",
    name: "Urología",
    icon: Droplet,
    doctor: "Dra. Lizzi Madlen Ciriaco Arroyo",
    credentials: "CMP 49321 · RNE 19765",
    experience: "11 años de experiencia",
    photo: urologia2,
    description:
      "Urólogа dedicada al diagnóstico y tratamiento de enfermedades del aparato urinario en hombres y mujeres, con un enfoque integral, preventivo y personalizado.",
    services: ["Cálculos renales", "Infecciones urinarias", "Ecografía urológica", "Salud prostática"],
  },
  {
    slug: "medicina-interna",
    name: "Medicina Interna",
    icon: Stethoscope,
    doctor: "Dr. Juan Ramón Cisneros Gonzales",
    credentials: "CMP 47012 · RNE 19234",
    experience: "12 años de experiencia",
    photo: medicinaInterna,
    description:
      "Médico internista enfocado en el diagnóstico y tratamiento integral de enfermedades del adulto, con manejo de patologías crónicas y atención preventiva personalizada.",
    services: ["Hipertensión arterial", "Diabetes", "Enfermedades crónicas", "Chequeo preventivo"],
  },
  {
    slug: "cardiologia",
    name: "Cardiología",
    icon: Heart,
    doctor: "Dr. Edwin Chong Flores",
    credentials: "CMP 32145 · RNE 15234",
    experience: "20 años de experiencia",
    photo: cardiologiaChong,
    description:
      "Cardiólogo con amplia trayectoria en el diagnóstico y tratamiento de enfermedades cardiovasculares, brindando atención preventiva y especializada para el cuidado integral del corazón.",
    services: ["Electrocardiograma", "Ecocardiografía", "Hipertensión arterial", "Control cardiovascular"],
  },
  {
    slug: "cirugia-general-3",
    name: "Cirugía General",
    icon: Scissors,
    doctor: "Dr. Carlos Fuentes Calle",
    credentials: "CMP 48217 · RNE 19543",
    experience: "12 años de experiencia",
    photo: cirugiaFuentes,
    description:
      "Cirujano general dedicado a procedimientos quirúrgicos abiertos y mínimamente invasivos, con un enfoque cercano, seguro y orientado a la pronta recuperación del paciente.",
    services: ["Cirugía laparoscópica", "Vesícula y vías biliares", "Hernias", "Cirugía abdominal"],
  },
  {
    slug: "cirugia-pediatrica",
    name: "Cirugía Pediátrica",
    icon: Baby,
    doctor: "Dr. Francisco Chincha Torrejón",
    credentials: "CMP 44321 · RNE 17890",
    experience: "14 años de experiencia",
    photo: cirugiaPediatricaChincha,
    description:
      "Cirujano pediátrico especializado en el tratamiento quirúrgico de bebés, niños y adolescentes, con un enfoque humano, seguro y orientado a su bienestar integral.",
    services: ["Hernias en niños", "Cirugía neonatal", "Apendicitis pediátrica", "Cirugía mínimamente invasiva"],
  },
  {
    slug: "geriatria",
    name: "Geriatría",
    icon: PersonStanding,
    doctor: "Dr. Juan Rodrigo Tuesta Nole",
    credentials: "CMP 43210 · RNE 17654",
    experience: "13 años de experiencia",
    photo: geriatriaTuesta,
    description:
      "Médico geriatra dedicado al cuidado integral del adulto mayor, brindando atención preventiva, manejo de enfermedades crónicas y acompañamiento personalizado para mejorar su calidad de vida.",
    services: ["Valoración geriátrica integral", "Control de enfermedades crónicas", "Memoria y demencias", "Prevención de caídas"],
  },
  {
    slug: "urologia-3",
    name: "Urología",
    icon: Droplet,
    doctor: "Dr. Juan Pablo Elguera Soto",
    credentials: "CMP 35421 · RNE 16012",
    experience: "22 años de experiencia",
    photo: urologiaElguera,
    description:
      "Urólogo con amplia trayectoria en el diagnóstico y tratamiento de enfermedades del aparato urinario y la salud masculina, brindando atención cercana, preventiva y especializada.",
    services: ["Cálculos renales", "Próstata", "Infecciones urinarias", "Ecografía urológica"],
  },
  {
    slug: "medicina-intensiva",
    name: "Medicina Intensiva",
    icon: HeartPulse,
    doctor: "Dr. Henrry Tinedo Alamán",
    credentials: "CMP 52310 · RNE 21456",
    experience: "10 años de experiencia",
    photo: medicinaIntensivaTinedo,
    description:
      "Médico intensivista especializado en el manejo integral del paciente crítico, con experiencia en cuidados intensivos, soporte vital avanzado y atención oportuna en situaciones de alta complejidad.",
    services: ["Cuidados intensivos", "Manejo del paciente crítico", "Soporte ventilatorio", "Emergencias médicas"],
  },
  {
    slug: "traumatologia-4",
    name: "Traumatología",
    icon: Bone,
    doctor: "Dr. Enrique Quillas Alegría",
    credentials: "CMP 33210 · RNE 15876",
    experience: "20 años de experiencia",
    photo: traumatologiaQuillas,
    description:
      "Traumatólogo con amplia experiencia en el tratamiento de lesiones óseas, articulares y deportivas, brindando atención integral orientada a la recuperación funcional del paciente.",
    services: ["Fracturas y luxaciones", "Lesiones deportivas", "Cirugía ortopédica", "Rehabilitación"],
  },
];
