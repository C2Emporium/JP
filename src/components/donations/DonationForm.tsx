"use client";

import { useState } from "react";

const HTG_PER_USD = 130;
const PRESETS = [500, 1000, 2500, 5000];

export function DonationForm() {
  const [amountHtg, setAmountHtg] = useState(1000);
  const amountUsd =
    amountHtg && amountHtg > 0 ? (amountHtg / HTG_PER_USD).toFixed(2) : "0.00";

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900">
          Faire un don à JP – Jeunesse et Progrès
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Votre contribution permet de financer des actions concrètes de
          jeunesse en Haïti : ateliers d&apos;éducation citoyenne, accompagnement
          scolaire, projets communautaires et initiatives portées par les jeunes.
        </p>
      </section>

      <section className="grid gap-8 md:grid-cols-[1.15fr,0.85fr]">
        <div className="space-y-6 rounded-2xl bg-white p-6 shadow-sm md:p-7">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-800">
              Montant en gourdes (HTG)
            </label>
            <div className="flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setAmountHtg(preset)}
                  className={`rounded-full border px-3 py-1.5 text-xs font-medium ${
                    amountHtg === preset
                      ? "border-[#004B9B] bg-[#E6F0FF] text-[#004B9B]"
                      : "border-slate-200 text-slate-600 hover:border-[#004B9B]/40"
                  }`}
                >
                  {preset.toLocaleString("fr-HT")} HTG
                </button>
              ))}
            </div>
            <input
              type="number"
              min={0}
              value={amountHtg}
              onChange={(e) => setAmountHtg(Number(e.target.value))}
              className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
            />
            <p className="text-xs text-slate-500">
              ≈ <span className="font-semibold">{amountUsd} USD</span> (taux
              indicatif, mis à jour périodiquement).
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-sm font-semibold text-slate-900">
              Don en ligne sécurisé
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              <button className="w-full rounded-lg bg-[#004B9B] py-2 text-sm font-semibold text-white hover:bg-[#003366]">
                Donner avec PayPal
              </button>
              <button className="w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-black">
                Donner par carte (Stripe)
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Les paiements en ligne sont traités par des partenaires
              internationaux. Un reçu peut être envoyé par email sur demande.
            </p>
          </div>
        </div>

        <div className="space-y-6 text-sm text-slate-700">
          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900">
              Virement bancaire (Haïti)
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              Coordonnées à confirmer avec votre institution bancaire.
            </p>
            <ul className="mt-3 space-y-1 text-xs">
              <li>Banque : Sogebank</li>
              <li>Nom du compte : JP – Jeunesse et Progrès</li>
              <li>Numéro de compte : …</li>
              <li>Référence : &quot;Don JP&quot; + votre nom</li>
            </ul>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900">
              MonCash / Natcash
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              Pour les donateurs en Haïti, les transferts mobiles sont souvent
              les plus simples.
            </p>
            <ul className="mt-3 space-y-1 text-xs">
              <li>Numéro MonCash : +509 XX XX XX XX</li>
              <li>Nom du compte : JP – Jeunesse et Progrès</li>
            </ul>
            <p className="mt-2 text-xs text-slate-500">
              Merci de nous envoyer une capture du reçu par WhatsApp ou email
              pour confirmation.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-5 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-900">
              Rester informé·e
            </h3>
            <p className="mt-2 text-xs text-slate-500">
              Inscrivez-vous pour recevoir des nouvelles des projets que vous
              soutenez.
            </p>
            <form className="mt-3 flex gap-2">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
              />
              <button className="rounded-lg bg-[#004B9B] px-3 py-2 text-xs font-semibold text-white hover:bg-[#003366]">
                S&apos;abonner
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

