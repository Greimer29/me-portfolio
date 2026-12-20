import type { Project } from "@/data/portfolio";
import ProjectVisual from "@/app/components/ProyectVisual";
import { ArrowRight, Lock } from "lucide-react";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="overflow-hidden rounded-[20px] border border-line bg-white shadow-[0_18px_42px_rgba(20,20,20,0.07)] transition hover:-translate-y-1 hover:shadow-[0_26px_54px_rgba(20,20,20,0.11)]">
      <div className="grid lg:grid-cols-2">
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-gold-soft px-3 py-1 text-[0.72rem] font-extrabold uppercase tracking-[0.06em] text-[#6b5700]">
              {project.categoryLabel}
            </span>
            <span className="rounded-full border border-line px-3 py-1 text-[0.72rem] font-extrabold uppercase tracking-[0.06em] text-muted">
              {project.status}
            </span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-extrabold leading-tight tracking-tight">
            {project.name}
          </h3>
          <p className="mt-2 text-sm font-extrabold text-[#6b5700]">
            Mi rol: {project.role}
          </p>

          <div className="mt-5 space-y-4 leading-7 text-zinc-700">
            <p>
              <strong className="text-ink">Problema:</strong> {project.problem}
            </p>
            <p>
              <strong className="text-ink">Solución:</strong> {project.solution}
            </p>
          </div>

          <ul
            className="mt-6 flex flex-wrap gap-2"
            aria-label={`Capacidades de ${project.name}`}
          >
            {project.highlights.map((highlight) => (
              <li
                key={highlight}
                className="rounded-full bg-paper px-3 py-1 text-sm font-bold text-zinc-700"
              >
                {highlight}
              </li>
            ))}
          </ul>

          <ul
            className="mt-5 flex flex-wrap gap-2"
            aria-label={`Tecnologías de ${project.name}`}
          >
            {project.stack.map((technology) => (
              <li
                key={technology}
                className="rounded-md border border-line px-2.5 py-1 font-mono text-[0.72rem] font-semibold text-muted"
              >
                {technology}
              </li>
            ))}
          </ul>

          {project.note ? (
            <p className="mt-6 flex gap-2 border-t border-line pt-5 text-sm leading-6 text-muted">
              <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{project.note}</span>
            </p>
          ) : null}

          {project.links.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-night px-5 py-2.5 text-sm font-extrabold text-white no-underline transition hover:bg-black hover:text-gold"
                >
                  {link.label}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <ProjectVisual project={project} />
      </div>
    </article>
  );
}