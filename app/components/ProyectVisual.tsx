import type { Project } from "@/data/portfolio";
import { ArrowRight } from "lucide-react";

export default function ProjectVisual({ project }: { project: Project }) {
  const isFlow = project.visual === "flow";

  return (
    <div
      className="visual-grid-bg relative min-h-[280px] overflow-hidden bg-night p-6 text-white sm:p-8"
      role="img"
      aria-label={`${project.visualTitle}: ${project.visualItems
        .map((item) => `${item.title}, ${item.detail}`)
        .join("; ")}.`}
    >
      <p className="mb-5 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-zinc-400">
        {project.visualTitle}
      </p>

      {isFlow ? (
        <div className="grid grid-cols-2 gap-3">
          {project.visualItems.map((item, index) => (
            <div
              key={`${item.title}-${index}`}
              className={`relative rounded-xl border px-4 py-3 ${
                item.hot
                  ? "border-gold bg-gold/10"
                  : "border-[#33332f] bg-[#191917]"
              }`}
            >
              <strong
                className={`block font-display text-[0.95rem] ${
                  item.hot ? "text-gold" : "text-white"
                }`}
              >
                {item.title}
              </strong>
              <span className="text-xs font-semibold text-zinc-400">
                {item.detail}
              </span>
              {index < project.visualItems.length - 1 ? (
                <span
                  className="absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 text-gold sm:block"
                  aria-hidden="true"
                >
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              ) : null}
            </div>
          ))}
        </div>
      ) : (
        <div
          className={`grid gap-3 ${
            project.visualItems.length <= 4 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3"
          }`}
        >
          {project.visualItems.map((item) => (
            <div
              key={item.title}
              className={`rounded-xl border px-4 py-3 ${
                item.hot
                  ? "border-gold bg-gold/10"
                  : "border-[#33332f] bg-[#191917]"
              }`}
            >
              <strong
                className={`block font-display text-[0.95rem] ${
                  item.hot ? "text-gold" : "text-white"
                }`}
              >
                {item.title}
              </strong>
              <span className="text-xs font-semibold text-zinc-400">
                {item.detail}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}