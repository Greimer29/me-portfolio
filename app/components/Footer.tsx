import { profile } from "@/data/portfolio";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-night py-8 text-zinc-400">
      <div className="mx-auto flex w-full max-w-[1180px] flex-wrap items-center justify-between gap-3 px-5 text-sm font-semibold sm:px-8 lg:px-10">
        <p>
          © {year} {profile.name} · {profile.role}
        </p>
        <p>
          {profile.locationShort} · {profile.workMode}
        </p>
        <a href="#inicio" className="font-extrabold text-white no-underline hover:text-gold">
          Volver arriba ↑
        </a>
      </div>
    </footer>
  );
}