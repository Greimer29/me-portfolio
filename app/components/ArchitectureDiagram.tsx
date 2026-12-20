import { architecture } from "@/data/portfolio";
import { ArrowDown } from "lucide-react";

function Node({
  title,
  detail,
  hot = false,
}: {
  title: string;
  detail: string;
  hot?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border px-3 py-3 text-center ${
        hot
          ? "border-gold bg-gold/10"
          : "border-[#33332f] bg-[#191917]"
      }`}
    >
      <strong
        className={`block font-display text-sm ${hot ? "text-gold" : "text-white"}`}
      >
        {title}
      </strong>
      <span className="text-xs font-semibold text-zinc-400">{detail}</span>
    </div>
  );
}

export default function ArchitectureDiagram() {
  return (
    <div
      className="rounded-2xl border border-[#2c2c29] bg-[#121210] p-5 shadow-[0_30px_60px_rgba(0,0,0,0.45)] sm:p-6"
      role="img"
      aria-label="Diagrama ilustrativo de arquitectura: aplicaciones web, Android y de escritorio conectadas a una API con AdonisJS y base de datos MySQL, desplegada con Docker y Railway."
    >
      <div className="mb-4 flex items-center justify-between gap-4">
        <span className="font-mono text-[0.72rem] uppercase tracking-[0.1em] text-zinc-400">
          {architecture.title}
        </span>
        <span className="flex gap-1.5" aria-hidden="true">
          <i className="block h-2.5 w-2.5 rounded-full bg-gold" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[#33332f]" />
          <i className="block h-2.5 w-2.5 rounded-full bg-[#33332f]" />
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {architecture.clients.map((client) => (
          <Node key={client.title} {...client} />
        ))}
      </div>

      <div className="flex justify-center py-1.5 text-gold" aria-hidden="true">
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </div>

      <Node {...architecture.api} hot />

      <div className="flex justify-center py-1.5 text-gold" aria-hidden="true">
        <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <Node {...architecture.database} />
        <Node {...architecture.integrations} />
      </div>

      <div className="mt-4 flex flex-wrap justify-between gap-2 border-t border-dashed border-[#33332f] pt-4 text-sm text-zinc-400">
        <span>Despliegue</span>
        <code className="font-mono text-[0.8rem] text-gold">
          {architecture.deployment}
        </code>
      </div>
    </div>
  );
}