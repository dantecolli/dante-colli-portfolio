export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  problem: string;
  contribution: string;
  technicalNote: string;
  impact: string;
  stack: string[];
  highlights: string[];
  preview: {
    label: string;
    title: string;
    items: string[];
  };
  metrics: {
    label: string;
    value: string;
  }[];
  demoUrl?: string;
  repoUrl?: string;
  status: "Demo lista" | "En desarrollo" | "Repositorio" | "Repositorio disponible";
  accent: "blue" | "cyan" | "green" | "steel";
};

export const projects: Project[] = [
  {
    slug: "clinica-fertilidad",
    title: "Sistema web de gestión para una clínica de fertilidad",
    eyebrow: "Django + Vue.js",
    description:
      "Plataforma web para gestionar una clínica de fertilidad con vistas diferenciadas para administración, médicos, pacientes y tratamientos.",
    problem:
      "Centraliza la gestión de una clínica de fertilidad con flujos para administración, médicos, pacientes y tratamientos.",
    contribution:
      "Participación full-stack en desarrollos backend y frontend, integrando vistas, lógica de negocio y consumo de APIs.",
    technicalNote:
      "Integra APIs creadas por distintos grupos, lo que exige coordinar contratos de datos y adaptar la aplicación a servicios externos.",
    impact: "Gestión de pacientes y tratamientos",
    stack: ["Python", "Django", "Vue.js", "Supabase", "APIs"],
    highlights: [
      "Módulos para distintos perfiles de usuario",
      "Integración con APIs desarrolladas por otros equipos",
      "Trabajo full-stack en backend y frontend"
    ],
    preview: {
      label: "Vista clínica",
      title: "Panel de tratamientos",
      items: ["Pacientes", "Médicos", "Tratamientos", "APIs externas"]
    },
    metrics: [
      { label: "Área", value: "Salud" },
      { label: "Stack", value: "Django" },
      { label: "Frontend", value: "Vue" }
    ],
    demoUrl: "https://fertilidad-dante.vercel.app",
    repoUrl: "https://github.com/dantecolli/TTPS-2025-Grupo-8",
    status: "Demo lista",
    accent: "blue"
  },
  {
    slug: "sitios-historicos",
    title: "Aplicación web para gestión y exploración de sitios históricos",
    eyebrow: "Flask API + Vue 3",
    description:
      "Aplicación full-stack con paneles de administración, edición de contenido y vistas públicas para explorar sitios históricos con mapas, fotos e información.",
    problem:
      "Permite administrar, publicar y explorar sitios históricos con información, imágenes y ubicación geográfica.",
    contribution:
      "Desarrollo backend y frontend para paneles de administración, usuarios visitantes y editores de contenido.",
    technicalNote:
      "Uso de geolocalización y mapas para que la exploración sea visual, contextual y útil para el usuario final.",
    impact: "Mapa geolocalizado",
    stack: ["Python", "Flask", "REST API", "Vue 3", "Mapas", "Geolocalización"],
    highlights: [
      "API REST construida con Flask",
      "Exploración visual con mapas y ubicación",
      "Paneles para administradores, editores y usuarios"
    ],
    preview: {
      label: "Exploración",
      title: "Mapa de sitios",
      items: ["Ubicación", "Fotos", "Reseñas", "Filtros"]
    },
    metrics: [
      { label: "API", value: "Flask" },
      { label: "UI", value: "Vue 3" },
      { label: "Mapa", value: "Geo" }
    ],
    demoUrl: "https://sitios-historicos-dante.vercel.app",
    repoUrl: "https://github.com/dantecolli/Sitios-Historicos-ProyectoDeSoftware",
    status: "Demo lista",
    accent: "cyan"
  },
  {
    slug: "nexo-airbnb",
    title: "Sistema web estilo Airbnb",
    eyebrow: "Django académico",
    description:
      "Proyecto académico inicial orientado a practicar gestión de reservas para inmuebles, paneles internos y flujos administrativos con Django.",
    problem:
      "Gestiona reservas de inmuebles y operaciones internas mediante paneles para administración y trabajadores.",
    contribution:
      "Implementación de funcionalidades web principales con Django como primer acercamiento a un sistema de reservas.",
    technicalNote:
      "Proyecto académico temprano que muestra evolución y base práctica antes de trabajos full-stack más completos.",
    impact: "Reservas y pagos demo",
    stack: ["Python", "Django", "CRUD", "Reservas"],
    highlights: [
      "Gestión de inmuebles y reservas",
      "Panel de administración",
      "Base práctica para proyectos web posteriores"
    ],
    preview: {
      label: "Reservas",
      title: "Flujo de alquileres",
      items: ["Inmuebles", "Solicitudes", "Pagos", "Roles demo"]
    },
    metrics: [
      { label: "Tipo", value: "Académico" },
      { label: "Stack", value: "Django" },
      { label: "Flujo", value: "Reservas" }
    ],
    demoUrl: "https://nexo-dante.vercel.app",
    repoUrl: "https://github.com/dantecolli/Proyecto-Nexo-Ing2",
    status: "Demo lista",
    accent: "steel"
  }
];
