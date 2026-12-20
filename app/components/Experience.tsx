import Reveal from "@/app/components/Reveal";
import SectionHeading from "@/app/components/SectionHeading";
import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section id="experiencia" className="bg-white py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          kicker="Experiencia"
          title="Mi trayectoria"
          intro="Empleo en empresas y proyectos freelance en paralelo: desarrollo de sistemas, soporte de ERP/POS y administración de infraestructura."
        />

        <ol className="relative ml-2 border-l-2 border-line sm:ml-4">
          {experience.map((job, index) => (
            <li key={`${job.company}-${job.role}`} className="relative pb-10 pl-8 last:pb-0 sm:pl-12">
              <span
                className={`absolute -left-[9px] top-2 h-4 w-4 rounded-full border-4 border-white ${
                  index === 0 ? "bg-gold shadow-[0_0_0_2px_#f0c21a]" : "bg-zinc-300"
                }`}
                aria-hidden="true"
              />
              <Reveal>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#8a7a00]">
                  {job.period}
                </p>
                <h3 className="mt-2 font-display text-2xl font-extrabold leading-tight tracking-tight">
                  {job.role}
                </h3>
                <p className="mt-1 font-extrabold text-muted">{job.company}</p>
                <ul className="mt-4 max-w-3xl list-disc space-y-2 pl-5 leading-7 text-zinc-700 marker:text-gold">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}