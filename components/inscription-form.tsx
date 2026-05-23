"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import PaymentStep from "@/components/payment-step";
import type { InscriptionData } from "@/lib/inscription-types";
import {
  TARIFS,
  formatMontant,
  genererReference,
  type ZoneTarif,
} from "@/lib/tarifs";

const DISCIPLINES = [
  "05 km handisport",
  "10 km scolaires régionaux",
  "21 km international",
] as const;

const ZONES: ZoneTarif[] = ["BAMA", "National", "International"];

const POINTURES = ["S", "M", "L", "XL", "XXL"] as const;

type FormData = {
  nom: string;
  prenoms: string;
  telephone: string;
  sexe: "" | "M" | "F";
  age: string;
  referenceCnib: string;
  disciplines: string[];
  zone: ZoneTarif | "";
  lieuNaissance: string;
  personneAPrevenir: string;
  telephoneUrgence: string;
  pointure: string;
};

const initialForm: FormData = {
  nom: "",
  prenoms: "",
  telephone: "",
  sexe: "",
  age: "",
  referenceCnib: "",
  disciplines: [],
  zone: "",
  lieuNaissance: "",
  personneAPrevenir: "",
  telephoneUrgence: "",
  pointure: "",
};

const inputClass =
  "w-full rounded-lg border border-marathon-border bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-500 focus:border-marathon-primary focus:ring-2 focus:ring-marathon-ring";

function RequiredMark() {
  return <span className="ml-0.5 text-red-500">*</span>;
}

function FormCard({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <div
      className="animate-fade-up rounded-xl border border-marathon-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
      style={{ animationDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function FileUpload({
  id,
  label,
  hint,
  file,
  onChange,
}: {
  id: string;
  label: string;
  hint?: string;
  file: File | null;
  onChange: (file: File | null) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="space-y-3">
      <div>
        <p className="text-sm font-medium text-slate-900">{label}</p>
        {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
      </div>
      <input
        ref={inputRef}
        id={id}
        type="file"
        accept=".pdf,.jpg,.jpeg,.png,.webp"
        onChange={(e: ChangeEvent<HTMLInputElement>) =>
          onChange(e.target.files?.[0] ?? null)
        }
        className="sr-only"
      />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="flex w-full items-center gap-3 rounded-lg border-2 border-dashed border-marathon-border bg-slate-50/80 px-4 py-5 text-left transition-all hover:border-marathon-primary hover:bg-emerald-50/50"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-marathon-primary/10 text-marathon-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </span>
        <span className="min-w-0 flex-1">
          {file ? (
            <>
              <span className="block truncate text-sm font-medium text-marathon-primary">
                {file.name}
              </span>
              <span className="text-xs text-slate-500">
                {(file.size / 1024).toFixed(1)} Ko — Cliquer pour changer
              </span>
            </>
          ) : (
            <>
              <span className="block text-sm font-medium text-slate-900">
                Ajouter un fichier
              </span>
              <span className="text-xs text-slate-500">PDF, JPG ou PNG</span>
            </>
          )}
        </span>
      </button>
    </div>
  );
}

export default function InscriptionForm() {
  const [form, setForm] = useState<FormData>(initialForm);
  const [files, setFiles] = useState({
    certificat: null as File | null,
    acteNaissance: null as File | null,
    licenceClub: null as File | null,
    copieCnib: null as File | null,
  });
  const [inscription, setInscription] = useState<InscriptionData | null>(null);
  const [errors, setErrors] = useState<string[]>([]);

  const update = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const toggleDiscipline = (value: string) => {
    setForm((prev) => ({
      ...prev,
      disciplines: prev.disciplines.includes(value)
        ? prev.disciplines.filter((v) => v !== value)
        : [...prev.disciplines, value],
    }));
  };

  const validate = (): string[] => {
    const errs: string[] = [];
    if (!form.sexe) errs.push("Veuillez sélectionner votre sexe.");
    if (!form.zone) errs.push("Veuillez sélectionner votre localité / zone.");
    if (!form.pointure) errs.push("Veuillez sélectionner votre pointure.");
    return errs;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (validationErrors.length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors([]);

    const data: InscriptionData = {
      nom: form.nom,
      prenoms: form.prenoms,
      telephone: form.telephone,
      sexe: form.sexe as "M" | "F",
      age: form.age,
      referenceCnib: form.referenceCnib,
      disciplines: form.disciplines,
      zone: form.zone as ZoneTarif,
      lieuNaissance: form.lieuNaissance,
      personneAPrevenir: form.personneAPrevenir,
      telephoneUrgence: form.telephoneUrgence,
      pointure: form.pointure,
      referenceInscription: genererReference(),
    };

    setInscription(data);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetAll = () => {
    setForm(initialForm);
    setFiles({
      certificat: null,
      acteNaissance: null,
      licenceClub: null,
      copieCnib: null,
    });
    setInscription(null);
    setErrors([]);
  };

  if (inscription) {
    return (
      <PaymentStep inscription={inscription} onReset={resetAll} />
    );
  }

  let delay = 0;
  const nextDelay = () => {
    delay += 60;
    return delay;
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl space-y-4 pb-16">
      <div className="rounded-xl border border-[#fcd116]/40 bg-[#fcd116]/10 px-4 py-3 text-center text-sm text-slate-800">
        <strong>Étape 1</strong> — Remplissez le formulaire, puis payez en ligne
        (Orange Money ou Moov Money).
      </div>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          <ul className="list-inside list-disc space-y-1">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      <FormCard delay={nextDelay()}>
        <div className="space-y-2">
          <label htmlFor="nom" className="block text-sm font-medium text-slate-900">
            Nom
            <RequiredMark />
          </label>
          <input
            id="nom"
            required
            value={form.nom}
            onChange={(e) => update("nom", e.target.value)}
            placeholder="Réponse courte"
            className={inputClass}
          />
        </div>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <div className="space-y-2">
          <label htmlFor="prenoms" className="block text-sm font-medium text-slate-900">
            Prénom(s)
            <RequiredMark />
          </label>
          <input
            id="prenoms"
            required
            value={form.prenoms}
            onChange={(e) => update("prenoms", e.target.value)}
            placeholder="Réponse courte"
            className={inputClass}
          />
        </div>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <div className="space-y-2">
          <label htmlFor="telephone" className="block text-sm font-medium text-slate-900">
            Numéro de téléphone
            <RequiredMark />
          </label>
          <input
            id="telephone"
            type="tel"
            required
            value={form.telephone}
            onChange={(e) => update("telephone", e.target.value)}
            placeholder="Ex : +226 70 00 00 00"
            className={inputClass}
          />
        </div>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <fieldset>
          <legend className="mb-3 text-sm font-medium text-slate-900">
            Sexe
            <RequiredMark />
          </legend>
          <div className="flex flex-wrap gap-4">
            {(["M", "F"] as const).map((s) => (
              <label
                key={s}
                className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-5 py-3 text-sm font-medium transition-all ${
                  form.sexe === s
                    ? "border-marathon-primary bg-emerald-50 text-marathon-primary"
                    : "border-marathon-border text-slate-900 hover:border-marathon-primary/40"
                }`}
              >
                <input
                  type="radio"
                  name="sexe"
                  value={s}
                  checked={form.sexe === s}
                  onChange={() => update("sexe", s)}
                  className="h-4 w-4 accent-marathon-primary"
                />
                {s === "M" ? "Masculin" : "Féminin"}
              </label>
            ))}
          </div>
        </fieldset>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <div className="space-y-2">
          <label htmlFor="age" className="block text-sm font-medium text-slate-900">
            Âge
          </label>
          <input
            id="age"
            type="number"
            min={1}
            max={120}
            value={form.age}
            onChange={(e) => update("age", e.target.value)}
            placeholder="Réponse courte"
            className={inputClass}
          />
        </div>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <div className="space-y-2">
          <label htmlFor="referenceCnib" className="block text-sm font-medium text-slate-900">
            Référence CNIB
            <RequiredMark />
          </label>
          <input
            id="referenceCnib"
            required
            value={form.referenceCnib}
            onChange={(e) => update("referenceCnib", e.target.value)}
            placeholder="Réponse courte"
            className={inputClass}
          />
        </div>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <fieldset>
          <legend className="mb-3 text-sm font-medium text-slate-900">Disciplines</legend>
          <div className="space-y-2">
            {DISCIPLINES.map((d) => (
              <label
                key={d}
                className={`flex cursor-pointer items-center gap-3 rounded-lg border px-4 py-3 text-sm text-slate-900 transition-all ${
                  form.disciplines.includes(d)
                    ? "border-marathon-primary bg-emerald-50"
                    : "border-transparent hover:bg-slate-50"
                }`}
              >
                <input
                  type="checkbox"
                  checked={form.disciplines.includes(d)}
                  onChange={() => toggleDiscipline(d)}
                  className="h-4 w-4 rounded accent-marathon-primary"
                />
                {d}
              </label>
            ))}
          </div>
        </fieldset>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <fieldset>
          <legend className="mb-1 text-sm font-medium text-slate-900">
            Localité / Zone
            <RequiredMark />
          </legend>
          <p className="mb-3 text-xs text-slate-500">
            Le tarif d&apos;inscription dépend de votre zone (voir affiche
            officielle).
          </p>
          <div className="space-y-2">
            {ZONES.map((z) => {
              const t = TARIFS[z];
              return (
                <label
                  key={z}
                  className={`flex cursor-pointer items-center justify-between gap-3 rounded-lg border px-4 py-3 transition-all ${
                    form.zone === z
                      ? "border-marathon-primary bg-emerald-50"
                      : "border-marathon-border hover:border-marathon-primary/40"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="zone"
                      value={z}
                      checked={form.zone === z}
                      onChange={() => update("zone", z)}
                      className="h-4 w-4 accent-marathon-primary"
                    />
                    <span>
                      <span className="block text-sm font-medium text-slate-900">
                        {z === "BAMA"
                          ? "BAMA"
                          : z === "National"
                            ? "National"
                            : "International"}
                      </span>
                      <span className="text-xs text-slate-500">
                        {t.description}
                      </span>
                    </span>
                  </span>
                  <span className="shrink-0 rounded-full bg-marathon-primary px-3 py-1 text-xs font-bold text-white">
                    {formatMontant(t.montant)}
                  </span>
                </label>
              );
            })}
          </div>
        </fieldset>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <div className="space-y-2">
          <label htmlFor="lieuNaissance" className="block text-sm font-medium text-slate-900">
            Lieu de naissance
          </label>
          <input
            id="lieuNaissance"
            value={form.lieuNaissance}
            onChange={(e) => update("lieuNaissance", e.target.value)}
            placeholder="Réponse courte"
            className={inputClass}
          />
        </div>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <div className="space-y-2">
          <label
            htmlFor="personneAPrevenir"
            className="block text-sm font-medium text-slate-900"
          >
            Personne à prévenir en cas de besoin
          </label>
          <input
            id="personneAPrevenir"
            value={form.personneAPrevenir}
            onChange={(e) => update("personneAPrevenir", e.target.value)}
            placeholder="Réponse courte"
            className={inputClass}
          />
        </div>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <div className="space-y-2">
          <label
            htmlFor="telephoneUrgence"
            className="block text-sm font-medium text-slate-900"
          >
            Numéro de téléphone de la personne à prévenir
          </label>
          <input
            id="telephoneUrgence"
            type="tel"
            value={form.telephoneUrgence}
            onChange={(e) => update("telephoneUrgence", e.target.value)}
            placeholder="Réponse courte"
            className={inputClass}
          />
        </div>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <fieldset>
          <legend className="mb-3 text-sm font-medium text-slate-900">
            Quelle est votre pointure ?
            <RequiredMark />
          </legend>
          <div className="flex flex-wrap gap-3">
            {POINTURES.map((p) => (
              <label
                key={p}
                className={`flex h-12 w-12 cursor-pointer items-center justify-center rounded-lg border text-sm font-semibold transition-all ${
                  form.pointure === p
                    ? "border-marathon-primary bg-marathon-primary text-white shadow-md"
                    : "border-marathon-border text-slate-900 hover:border-marathon-primary/50"
                }`}
              >
                <input
                  type="radio"
                  name="pointure"
                  value={p}
                  checked={form.pointure === p}
                  onChange={() => update("pointure", p)}
                  className="sr-only"
                />
                {p}
              </label>
            ))}
          </div>
        </fieldset>
      </FormCard>

      <FormCard delay={nextDelay()}>
        <FileUpload
          id="certificat"
          label="Avez-vous un certificat d'aptitude sportive ? Si oui, téléchargez-le"
          hint="Document facultatif"
          file={files.certificat}
          onChange={(f) => setFiles((prev) => ({ ...prev, certificat: f }))}
        />
      </FormCard>

      <FormCard delay={nextDelay()}>
        <FileUpload
          id="acteNaissance"
          label="Une copie de l'extrait d'acte de naissance"
          file={files.acteNaissance}
          onChange={(f) => setFiles((prev) => ({ ...prev, acteNaissance: f }))}
        />
      </FormCard>

      <FormCard delay={nextDelay()}>
        <FileUpload
          id="licenceClub"
          label="Une licence de son club"
          file={files.licenceClub}
          onChange={(f) => setFiles((prev) => ({ ...prev, licenceClub: f }))}
        />
      </FormCard>

      <FormCard delay={nextDelay()}>
        <FileUpload
          id="copieCnib"
          label="Une copie de la CNIB"
          file={files.copieCnib}
          onChange={(f) => setFiles((prev) => ({ ...prev, copieCnib: f }))}
        />
      </FormCard>

      <div
        className="animate-fade-up pt-4"
        style={{ animationDelay: `${nextDelay()}ms` }}
      >
        <button
          type="submit"
          className="w-full rounded-xl bg-marathon-primary py-4 text-base font-semibold text-white shadow-lg shadow-emerald-900/20 transition-all hover:bg-marathon-primary-dark hover:shadow-xl active:scale-[0.99]"
        >
          Continuer vers le paiement
        </button>
        <p className="mt-3 text-center text-xs text-slate-500">
          Les champs marqués d&apos;un{" "}
          <span className="text-red-500">*</span> sont obligatoires
        </p>
      </div>
    </form>
  );
}
