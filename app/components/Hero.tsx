import ArchitectureDiagram from "@/app/components/ArchitectureDiagram";
import {
  ArrowDown,
  Download,
  Globe,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { SiGithub } from "react-icons/si";
import { heroFacts, profile } from "@/data/portfolio";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-night text-white">
      <div className="hero-grid-bg absolute inset-0" aria-hidden="true" />
      <div
        className="absolute -right-36 -top-36 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(240,194,26,0.22),transparent_65%)]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-[1180px] items-center gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-10 lg:py-24">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-[#3a3a36] bg-[#161614] px-4 py-1.5 text-sm font-bold text-zinc-100">
            <span
              className="availability-dot h-2.5 w-2.5 rounded-full bg-green-400"
              aria-hidden="true"
            />
            {profile.availability}
          </p>

          <h1 className="mt-6 font-display text-6xl font-black leading-[0.98] tracking-tight sm:text-7xl lg:text-[5.4rem]">
            Greimer <span className="text-gold">Pérez</span>
          </h1>

          <p className="mt-3 font-display text-2xl font-bold tracking-tight text-zinc-300 sm:text-3xl">
            {profile.role} <span className="text-gold">/</span>{" "}
            {profile.roleDetail}
          </p>

          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-300">
            {profile.summary}
          </p>
          <p className="mt-4 max-w-xl text-lg leading-8 text-zinc-300">
            {profile.specialty}
          </p>

          <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-zinc-400">
            <li className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
              {profile.location}
            </li>
            <li className="inline-flex items-center gap-2">
              <Globe className="h-4 w-4 text-gold" aria-hidden="true" />
              {profile.workMode}
            </li>
            <li className="inline-flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-gold" aria-hidden="true" />
              {profile.educationShort}
            </li>
          </ul>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href="#proyectos"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-gold px-6 py-3 font-extrabold text-night no-underline transition hover:-translate-y-0.5 hover:brightness-105"
            >
              Ver proyectos
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.cvPath}
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-[#3f3f3a] px-6 py-3 font-extrabold text-white no-underline transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Descargar CV
            </a>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-[#3f3f3a] px-6 py-3 font-extrabold text-white no-underline transition hover:-translate-y-0.5 hover:border-gold hover:text-gold"
            >
              <SiGithub className="h-5 w-5" aria-hidden="true" />
              GitHub · {profile.githubUsername}
            </a>
          </div>

          <dl className="mt-11 flex flex-wrap border-t border-[#2a2a28]">
            {heroFacts.map((fact) => (
              <div key={fact.label} className="mr-7 pt-5">
                <dt className="sr-only">{fact.label}</dt>
                <dd className="font-display text-2xl font-extrabold leading-tight">
                  {fact.value}
                </dd>
                <dd className="max-w-[11rem] text-sm font-semibold text-zinc-400">
                  {fact.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <ArchitectureDiagram />
      </div>
    </section>
  );
}