import type { ZoneTarif } from "./tarifs";

export type InscriptionData = {
  nom: string;
  prenoms: string;
  telephone: string;
  sexe: "M" | "F";
  age: string;
  referenceCnib: string;
  disciplines: string[];
  zone: ZoneTarif;
  lieuNaissance: string;
  personneAPrevenir: string;
  telephoneUrgence: string;
  pointure: string;
  referenceInscription: string;
};
