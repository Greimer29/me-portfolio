"use client";

import { useMemo, useState } from "react";
import ProjectCard from "@/app/components/ProjectCard";
import Reveal from "@/app/components/Reveal";
import SectionHeading from "@/app/components/SectionHeading";
import {
  projectFilters,
  projects,
  type ProjectCategory,
} from "@/data/portfolio";

type FilterId = "all" | ProjectCategory;

export default function Projects() {
  const [filter, setFilter] = useState<FilterId>("all");

  const counts = useMemo(() => {
    return projectFilters.reduce<Record<FilterId, number>>(
      (result, item) => {
        result[item.id] =
          item.id === "all"
            ? projects.length
            : projects.filter((project) => project.category === item.id).length;
        return result;
      },
      { all: 0, multiplataforma: 0, integracion: 0, "web-movil": 0 },
    );
  }, []);

  const visibleProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="proyectos" className="bg-paper py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          kicker="Proyectos"
          title="Sistemas que he construido"
          intro="Casos reales de operación comercial e institucional: cada uno con su problema, la solución y el stack con el que lo resolví."
        />

        <div
          className="mb-8 flex flex-wrap gap-2"
          role="group"
          aria-label="Filtrar proyectos por tipo"
        >
          {projectFilters.map((item) => {
            const selected = filter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setFilter(item.id)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 py-2 text-sm font-extrabold transition ${
                  selected
                    ? "border-night bg-night text-white"
                    : "border-line bg-white text-ink hover:border-night"
                }`}
              >
                {item.label}
                <span
                  className={`rounded-full px-2 py-0.5 text-xs ${
                    selected ? "bg-gold text-night" : "bg-paper text-muted"
                  }`}
                >
                  {counts[item.id]}
                </span>
              </button>
            );
          })}
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {visibleProjects.length} proyectos visibles
        </p>

        <div className="grid gap-6">
          {visibleProjects.map((project) => (
            <Reveal key={project.slug}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}