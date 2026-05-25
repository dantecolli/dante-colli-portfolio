import Image from "next/image";
import {
  Database,
  ExternalLink,
  GitBranch,
  LayoutDashboard,
  Mail,
  Rocket,
  ShieldCheck,
  Workflow
} from "lucide-react";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";

const coreStack = [
  "Python",
  "Java",
  "Rust",
  "Django",
  "Flask",
  "REST APIs",
  "Vue.js",
  "SQL",
  "PostgreSQL",
  "MySQL",
  "Git/GitHub",
  "Supabase",
  "Power BI",
  "Linux",
  "Inglés C1"
];

const contributionAreas = [
  {
    icon: Workflow,
    title: "APIs REST",
    text: "Diseño endpoints claros, conecto servicios externos y estructuro flujos para frontends reales."
  },
  {
    icon: Database,
    title: "Modelado de datos",
    text: "Trabajo con entidades, relaciones, validaciones y consultas pensadas para casos de uso concretos."
  },
  {
    icon: Rocket,
    title: "Deploy y demos",
    text: "Preparo proyectos para que puedan probarse online con datos demo y navegación estable."
  },
  {
    icon: ShieldCheck,
    title: "Autenticación",
    text: "Implemento roles, sesiones, permisos y accesos diferenciados según el tipo de usuario."
  },
  {
    icon: LayoutDashboard,
    title: "Paneles admin",
    text: "Construyo vistas internas para gestionar usuarios, contenidos, reservas, tratamientos y operaciones."
  }
];

export default function Home() {
  const emailUrl = profile.links.email
    ? `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        profile.links.email
      )}&su=${encodeURIComponent("Contacto desde portfolio - Dante Colli")}`
    : "";

  return (
    <main>
      <section className="hero" id="top">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-identity">
            <Image alt="Logo DC" height={76} priority src="/dc-logo.png" width={76} />
            <div>
              <h1>{profile.name}</h1>
              <span>{profile.role}</span>
            </div>
          </div>
          <p className="hero-intro">{profile.headline}</p>
          <p className="hero-summary">{profile.summary}</p>

          <div className="hero-actions" aria-label="Acciones principales">
            <a className="button button-primary" href="#projects">
              Ver proyectos
            </a>
            <a className="button button-primary" href="#contact">
              Contacto
            </a>
          </div>

          <div className="intro-strip" aria-label="Resumen de perfil">
            <div>
              <span>Estudios</span>
              <strong>{profile.education}</strong>
            </div>
            <div>
              <span>Stack principal</span>
              <strong>{coreStack.join(" · ")}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section capabilities-section" id="aporte">
        <div className="section-heading compact-heading">
          <p className="eyebrow">Qué puedo aportar</p>
          <h2>Backend aplicado a productos web que necesitan datos, roles y flujos reales.</h2>
          <p>
            Mi foco está en construir bases sólidas para aplicaciones web:
            APIs mantenibles, modelos de datos claros, autenticación, paneles de gestión
            y despliegues que permitan mostrar el producto funcionando.
          </p>
        </div>

        <div className="capability-grid">
          {contributionAreas.map((item) => {
            const Icon = item.icon;

            return (
              <article className="capability-card" key={item.title}>
                <span className="capability-icon">
                  <Icon aria-hidden="true" size={19} />
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section projects-section" id="projects">
        <div className="section-heading">
          <p className="eyebrow">Aplicaciones web y backend</p>
          <h2>Proyectos académicos y full-stack donde apliqué lógica de negocio, APIs y bases de datos.</h2>
          <p>
            La selección muestra mi experiencia práctica con Django, Flask,
            Vue.js, Supabase, modelado de datos e integración de servicios.
            Cada proyecto incluye contexto, aporte personal, demo publicada y enlace al repositorio.
          </p>
        </div>

        <ProjectShowcase projects={projects} />
      </section>

      <section className="contact-band" id="contact">
        <div>
          <p className="eyebrow">Contacto</p>
          <h2>Preparado para aplicar mis conocimientos en proyectos reales, aprender en equipo y aportar soluciones desde el backend.</h2>
        </div>
        <div className="contact-actions">
          {profile.links.github ? (
            <a
              className="social-link"
              href={profile.links.github}
              rel="noreferrer"
              target="_blank"
            >
              <span className="social-icon">
                <GitBranch aria-hidden="true" size={18} />
              </span>
              <span>GitHub</span>
              <ExternalLink aria-hidden="true" size={16} />
            </a>
          ) : null}
          {profile.links.linkedin ? (
            <a
              className="social-link"
              href={profile.links.linkedin}
              rel="noreferrer"
              target="_blank"
            >
              <span className="social-icon">in</span>
              <span>LinkedIn</span>
              <ExternalLink aria-hidden="true" size={16} />
            </a>
          ) : null}
          {profile.links.email ? (
            <a
              className="social-link social-link-primary"
              href={emailUrl}
              rel="noreferrer"
              target="_blank"
            >
              <span className="social-icon">
                <Mail aria-hidden="true" size={18} />
              </span>
              Email
              <ExternalLink aria-hidden="true" size={16} />
            </a>
          ) : null}
        </div>
      </section>
    </main>
  );
}
