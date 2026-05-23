export type ZoneTarif = "BAMA" | "National" | "International";

export const TARIFS: Record<
  ZoneTarif,
  { label: string; montant: number; description: string }
> = {
  BAMA: {
    label: "Ressortissants de Bama",
    montant: 1000,
    description: "Populations de Bama",
  },
  National: {
    label: "Nationaux",
    montant: 2000,
    description: "Populations de Bobo & autres",
  },
  International: {
    label: "Internationaux",
    montant: 20000,
    description: "Participants internationaux",
  },
};

export function formatMontant(montant: number): string {
  return new Intl.NumberFormat("fr-FR").format(montant) + " FCFA";
}

export function genererReference(): string {
  const date = new Date();
  const y = date.getFullYear().toString().slice(-2);
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  const rand = Math.random().toString(36).slice(2, 8).toUpperCase();
  return `MRB-${y}${m}${d}-${rand}`;
}
