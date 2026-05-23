import EventHero from "@/components/event-hero";
import InscriptionForm from "@/components/inscription-form";

export default function Home() {
  return (
    <div className="marathon-form-surface min-h-full bg-[#eef2f6]">
      <EventHero />

      <div className="relative -mt-6 px-4 sm:px-6">
        <InscriptionForm />
      </div>

      <footer className="pb-8 pt-6 text-center text-xs text-slate-500">
        <p className="font-medium text-marathon-primary">
          Marathon International des Rizières Bobo-Bama
        </p>
        <p className="mt-1">12 &amp; 13 juin 2026 — Bobo-Dioulasso, Burkina Faso</p>
        <p className="mt-2">
          ANGE · AGRODIA Burkina Faso — Plus de 7 000 000 FCFA à partager
        </p>
      </footer>
    </div>
  );
}
