import Image from "next/image";

export default function EventHero() {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#1b6b3a] via-[#228b47] to-[#145a2e] pb-8 pt-8 sm:pb-10">
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/5"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-white/5"
        aria-hidden
      />

      <div className="relative mx-auto max-w-2xl px-4 sm:px-6">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-white backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#fcd116]" />
          1ère Édition 2026 — 12 &amp; 13 juin — Bobo-Dioulasso
        </div>

        <div className="animate-fade-up overflow-hidden rounded-2xl border-2 border-[#fcd116]/50 bg-[#145a2e] shadow-2xl">
          {/* Affiche complète — object-contain pour ne rien rogner */}
          <div className="relative bg-[#0d3d1f] p-2 sm:p-3">
            <Image
              src="/affiche-marathon-2026.png"
              alt="Affiche officielle — Marathon International des Rizières Bobo-Bama, 1ère édition 2026. Du 12 au 13 juin 2026 à Bobo-Dioulasso."
              width={1080}
              height={1520}
              className="mx-auto h-auto w-full rounded-lg"
              sizes="(max-width: 672px) 100vw, 672px"
              priority
              quality={92}
            />
          </div>

          <div className="border-t border-[#fcd116]/30 bg-white px-5 py-4 sm:px-6 sm:py-5">
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-marathon-primary">
              De la semence à la victoire
            </p>
            <p className="mt-2 text-center text-sm text-slate-600">
              Inscription en ligne · Orange Money · Moov Money
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              {[
                { km: "05 km", label: "Handisport" },
                { km: "10 km", label: "Scolaires" },
                { km: "21 km", label: "International" },
              ].map((d) => (
                <span
                  key={d.km}
                  className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-semibold text-marathon-primary"
                >
                  {d.km} — {d.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
