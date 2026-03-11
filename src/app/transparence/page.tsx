const REPORTS = [
  {
    annee: "2024",
    titre: "Rapport d’activités 2024",
    fichier: "/rapports/rapport-activites-2024.pdf",
  },
  {
    annee: "2023",
    titre: "Bilan des projets 2023",
    fichier: "/rapports/bilan-projets-2023.pdf",
  },
];

export const metadata = {
  title: "Transparence | JP – Jeunesse et Progrès",
};

export default function TransparencePage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900">Transparence</h1>
        <p className="max-w-2xl text-sm text-slate-600">
          La confiance de nos partenaires, donateurs et bénéficiaires repose sur
          notre capacité à rendre compte de nos actions. Vous trouverez ici les
          principaux rapports et documents publics de JP – Jeunesse et Progrès.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Rapports d’activités
        </h2>
        <div className="space-y-2 rounded-2xl bg-white p-5 shadow-sm">
          {REPORTS.map((report) => (
            <div
              key={report.titre}
              className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-none last:pb-0"
            >
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {report.titre}
                </p>
                <p className="text-xs text-slate-500">Année {report.annee}</p>
              </div>
              <a
                href={report.fichier}
                className="rounded-full bg-[#004B9B] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#003366]"
              >
                Télécharger (PDF)
              </a>
            </div>
          ))}
          <p className="mt-3 text-xs text-slate-500">
            Certains rapports peuvent être en cours de finalisation. Pour des
            besoins spécifiques (propositions, budgets détaillés, etc.),
            n’hésitez pas à nous contacter directement.
          </p>
        </div>
      </section>
    </div>
  );
}

