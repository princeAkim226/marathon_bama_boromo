"use client";

import Image from "next/image";
import { useState } from "react";
import type { InscriptionData } from "@/lib/inscription-types";
import { TARIFS, formatMontant } from "@/lib/tarifs";

type PaymentMethod = "orange" | "moov" | null;

const CONTACTS = [
  { label: "Contact 1", tel: "+22675764666" },
  { label: "Contact 2", tel: "+22657623953" },
  { label: "Contact 3", tel: "+22676781118" },
];

export default function PaymentStep({
  inscription,
  onReset,
}: {
  inscription: InscriptionData;
  onReset: () => void;
}) {
  const [method, setMethod] = useState<PaymentMethod>(null);
  const [paid, setPaid] = useState(false);
  const [copied, setCopied] = useState(false);

  const tarif = TARIFS[inscription.zone];
  const montant = tarif.montant;
  const ref = inscription.referenceInscription;

  const copyRef = async () => {
    await navigator.clipboard.writeText(ref);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (paid) {
    return (
      <div className="animate-fade-up mx-auto max-w-2xl rounded-2xl border border-marathon-border bg-white p-8 text-center shadow-lg sm:p-10">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-marathon-primary">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden
          >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-slate-900">
          Demande de paiement enregistrée
        </h2>
        <p className="mt-3 text-sm text-slate-600">
          Merci {inscription.prenoms} {inscription.nom}. Votre paiement via{" "}
          {method === "orange" ? "Orange Money" : "Moov Money"} sera vérifié
          sous peu. Conservez la référence{" "}
          <strong className="text-marathon-primary">{ref}</strong>.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-8 rounded-full bg-marathon-primary px-8 py-3 text-sm font-semibold text-white hover:bg-marathon-primary-dark"
        >
          Nouvelle inscription
        </button>
      </div>
    );
  }

  return (
    <div className="animate-fade-up mx-auto max-w-2xl space-y-4 pb-16">
      <div className="overflow-hidden rounded-2xl border border-[#fcd116]/40 bg-[#145a2e] shadow-sm">
        <Image
          src="/affiche-marathon-2026.png"
          alt="Marathon International des Rizières Bobo-Bama"
          width={672}
          height={200}
          className="h-28 w-full object-cover object-top sm:h-36"
          sizes="672px"
        />
      </div>

      <div className="rounded-2xl border border-marathon-border bg-white p-6 shadow-sm sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wider text-marathon-primary">
          Étape 2 — Paiement
        </p>
        <h2 className="mt-2 text-xl font-bold text-slate-900">
          Régler vos frais d&apos;inscription
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {inscription.prenoms} {inscription.nom} — {tarif.label}
        </p>

        <div className="mt-6 rounded-xl bg-gradient-to-br from-emerald-50 to-white p-5 ring-1 ring-marathon-primary/20">
          <p className="text-sm text-slate-600">Montant à payer</p>
          <p className="mt-1 text-3xl font-bold text-marathon-primary">
            {formatMontant(montant)}
          </p>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-white px-3 py-1.5 font-mono text-sm text-slate-800 ring-1 ring-marathon-border">
              Réf. {ref}
            </span>
            <button
              type="button"
              onClick={copyRef}
              className="rounded-md bg-marathon-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-marathon-primary-dark"
            >
              {copied ? "Copié !" : "Copier la référence"}
            </button>
          </div>
        </div>

        <ul className="mt-4 space-y-1 text-xs text-slate-500">
          <li>• Bama (ressortissants) : 1 000 FCFA</li>
          <li>• Nationaux (Bobo &amp; autres) : 2 000 FCFA</li>
          <li>• Internationaux : 20 000 FCFA</li>
        </ul>
      </div>

      <div className="rounded-2xl border border-marathon-border bg-white p-6 shadow-sm">
        <p className="mb-4 text-sm font-medium text-slate-900">
          Choisissez votre moyen de paiement
        </p>
        <div className="grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setMethod("orange")}
            className={`flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all ${
              method === "orange"
                ? "border-[#ff6600] bg-orange-50 ring-2 ring-[#ff6600]/30"
                : "border-marathon-border hover:border-[#ff6600]/50"
            }`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#ff6600] text-lg font-bold text-white">
              OM
            </span>
            <span>
              <span className="block font-semibold text-slate-900">
                Orange Money
              </span>
              <span className="text-xs text-slate-500">
                Paiement mobile sécurisé
              </span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMethod("moov")}
            className={`flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all ${
              method === "moov"
                ? "border-[#0066cc] bg-blue-50 ring-2 ring-[#0066cc]/30"
                : "border-marathon-border hover:border-[#0066cc]/50"
            }`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0066cc] text-lg font-bold text-white">
              MV
            </span>
            <span>
              <span className="block font-semibold text-slate-900">
                Moov Money
              </span>
              <span className="text-xs text-slate-500">
                Paiement mobile sécurisé
              </span>
            </span>
          </button>
        </div>
      </div>

      {method && (
        <div className="rounded-2xl border border-marathon-border bg-white p-6 shadow-sm">
          <h3 className="font-semibold text-slate-900">
            Instructions {method === "orange" ? "Orange Money" : "Moov Money"}
          </h3>
          <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-slate-700">
            <li>
              Ouvrez l&apos;application{" "}
              {method === "orange" ? "Orange Money" : "Moov Money"} sur votre
              téléphone.
            </li>
            <li>
              Effectuez un transfert de{" "}
              <strong>{formatMontant(montant)}</strong> au numéro marchand
              indiqué par l&apos;organisation.
            </li>
            <li>
              Indiquez impérativement la référence{" "}
              <strong className="font-mono text-marathon-primary">{ref}</strong>{" "}
              dans le motif du paiement.
            </li>
            <li>
              Conservez le reçu de transaction puis confirmez ci-dessous.
            </li>
          </ol>

          <p className="mt-4 text-xs text-slate-500">
            Besoin d&apos;aide ? Contactez l&apos;organisation :
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CONTACTS.map((c) => (
              <a
                key={c.tel}
                href={`tel:${c.tel}`}
                className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-emerald-50 hover:text-marathon-primary"
              >
                {c.tel.replace("+226", "+226 ")}
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPaid(true)}
            className={`mt-6 w-full rounded-xl py-4 text-base font-semibold text-white shadow-lg transition-all active:scale-[0.99] ${
              method === "orange"
                ? "bg-[#ff6600] hover:bg-[#e55a00]"
                : "bg-[#0066cc] hover:bg-[#0055aa]"
            }`}
          >
            J&apos;ai effectué le paiement — Confirmer
          </button>
        </div>
      )}

      <button
        type="button"
        onClick={onReset}
        className="w-full text-center text-sm text-slate-500 underline hover:text-marathon-primary"
      >
        Modifier mon inscription
      </button>
    </div>
  );
}
