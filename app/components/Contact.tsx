import CopyEmailButton from "@/app/components/CopyEmailButton";
import { Download, Mail } from "lucide-react";
import { SiGithub } from "react-icons/si";
import { contact, profile } from "@/data/portfolio";

export default function Contact() {
  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(
    contact.emailSubject,
  )}`;

  return (
    <section id="contacto" className="bg-gold py-20 text-night sm:py-24">
      <div className="mx-auto w-full max-w-[1180px] px-5 sm:px-8 lg:px-10">
        <p className="mb-3 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.14em]">
          <span className="h-[3px] w-7 rounded bg-night" aria-hidden="true" />
          {contact.kicker}
        </p>
        <h2 className="max-w-3xl font-display text-5xl font-black leading-[1.02] tracking-tight sm:text-6xl">
          {contact.title}
        </h2>
        <p className="mt-5 max-w-2xl text-lg font-semibold leading-8 text-zinc-800">
          {contact.intro}
        </p>

        <div className="mt-9 flex flex-wrap items-start gap-3">
          <a
            href={mailto}
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-night px-6 py-3 font-extrabold text-white no-underline transition hover:-translate-y-0.5 hover:text-gold"
          >
            <Mail className="h-5 w-5" aria-hidden="true" />
            {profile.email}
          </a>
          <CopyEmailButton email={profile.email} />
          <a
            href={profile.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-night px-6 py-3 font-extrabold text-night no-underline transition hover:-translate-y-0.5 hover:bg-night hover:text-gold"
          >
            <SiGithub className="h-5 w-5" aria-hidden="true" />
            GitHub · {profile.githubUsername}
          </a>
          <a
            href={profile.cvPath}
            className="inline-flex min-h-[50px] items-center gap-2 rounded-full border-2 border-night px-6 py-3 font-extrabold text-night no-underline transition hover:-translate-y-0.5 hover:bg-night hover:text-gold"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Descargar CV
          </a>
        </div>
      </div>
    </section>
  );
}