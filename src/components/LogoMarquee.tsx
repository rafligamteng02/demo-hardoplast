import { clients } from "@/content/company";

export function LogoMarquee() {
  const items = [...clients, ...clients];

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee items-center gap-3">
        {items.map((name, index) => (
          <span
            key={`${name}-${index}`}
            className="whitespace-nowrap rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold tracking-tight text-brand-950/70 shadow-soft"
            aria-hidden={index >= clients.length}
          >
            {name}
          </span>
        ))}
      </div>
    </div>
  );
}
