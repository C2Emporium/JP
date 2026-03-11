export const metadata = {
  title: "Demande d'aide | JP – Jeunesse et Progrès",
};

export default function DemandeAidePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900">
          Demande d'aide à JP – Jeunesse et Progrès
        </h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Ce formulaire permet aux organisations, établissements scolaires,
          groupes de jeunes ou collectivités de solliciter un appui de JP –
          Jeunesse et Progrès pour un projet, une activité ou un partenariat.
        </p>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
        <form className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-800">
                Nom de l'organisation / structure
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
                placeholder="Nom complet de votre organisation"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-800">
                Personne de contact
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
                placeholder="Nom et prénom"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-800">
                Email
              </label>
              <input
                type="email"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
                placeholder="exemple@email.com"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-800">
                Téléphone / WhatsApp
              </label>
              <input
                type="tel"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
                placeholder="+509 ..."
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-800">
              Type de demande
            </label>
            <select className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]">
              <option>Appui à un projet de jeunesse</option>
              <option>Animation / formation dans un établissement</option>
              <option>Partenariat institutionnel</option>
              <option>Autre demande</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-800">
              Description de la demande
            </label>
            <textarea
              rows={5}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
              placeholder="Expliquez brièvement le contexte, vos besoins et le rôle que vous imaginez pour JP – Jeunesse et Progrès."
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-800">
              Localisation du projet / de la demande
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
              placeholder="Ville, commune, quartier..."
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-800">
              Période souhaitée
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
              placeholder="Dates ou période estimée"
            />
          </div>

          <p className="text-xs text-slate-500">
            En envoyant ce formulaire, vous autorisez JP – Jeunesse et Progrès
            à utiliser les informations fournies uniquement pour analyser votre
            demande et vous recontacter.
          </p>

          <button
            type="submit"
            className="rounded-full bg-[#004B9B] px-6 py-2 text-sm font-semibold text-white shadow hover:bg-[#003366]"
          >
            Envoyer la demande
          </button>
        </form>
      </section>
    </div>
  );
}

