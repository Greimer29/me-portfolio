import Reveal from "@/app/components/Reveal";
import SectionHeading from "@/app/components/SectionHeading";
import { education, languages } from "@/data/portfolio";

export default function Education() {
  return (
    <section id="educacion" className="bg-white py-20 sm:py-24">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <SectionHeading kicker="Educación" intro="`{false}`" title="Formación e idiomas" />

        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className="h-full">
            <article className="h-full rounded-2xl border border-line bg-paper p-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#8a7a00]">
                {education.period}
              </p>
              <h3 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight">
                {education.title}
              </h3>
              <p className="mt-2 font-semibold leading-7 text-muted">
                {education.institution}
              </p>
            </article>
          </Reveal>

          <Reveal className="h-full">
            <article className="h-full rounded-2xl border border-line bg-paper p-7">
              <h3 className="font-display text-3xl font-extrabold leading-tight tracking-tight">
                Idiomas
              </h3>
              <dl className="mt-5 divide-y divide-line">
                {languages.map((language) => (
                  <div
                    key={language.name}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <dt className="font-extrabold">{language.name}</dt>
                    <dd className="text-right font-semibold text-muted">
                      {language.level}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}