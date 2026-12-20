import Reveal from "@/app/components/Reveal";
import SectionHeading from "@/app/components/SectionHeading";
import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <section id="habilidades" className="bg-paper py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <SectionHeading
          kicker="Habilidades"
          title="Stack y herramientas"
          intro="Tecnologías que uso en sistemas reales, agrupadas por el trabajo que resuelven."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <Reveal key={group.title} className="h-full">
              <article className="h-full rounded-2xl border border-line bg-white p-6 shadow-[0_12px_30px_rgba(20,20,20,0.05)]">
                <h3 className="flex items-center gap-3 font-display text-xl font-extrabold tracking-tight">
                  <span className="h-6 w-1.5 rounded bg-gold" aria-hidden="true" />
                  {group.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full bg-paper px-3 py-1 text-sm font-bold text-zinc-700"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}