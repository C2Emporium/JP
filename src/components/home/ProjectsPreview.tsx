export function ProjectsPreview() {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Projets récents
          </h2>
          <p className="text-sm text-slate-600">
            Quelques exemples d&apos;initiatives portées par les jeunes.
          </p>
        </div>
        <a
          href="/projets"
          className="hidden text-sm font-medium text-[#004B9B] hover:underline md:inline"
        >
          Voir tous les projets
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="space-y-2 rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#004B9B]">
            En cours · Port-au-Prince
          </p>
          <h3 className="text-sm font-semibold text-slate-900">
            Ateliers d&apos;éducation citoyenne dans les lycées
          </h3>
          <p className="text-xs text-slate-600">
            Sensibilisation des élèves aux droits, devoirs et à la
            participation démocratique.
          </p>
        </article>
        <article className="space-y-2 rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#004B9B]">
            Terminé · Cap-Haïtien
          </p>
          <h3 className="text-sm font-semibold text-slate-900">
            Programme de tutorat scolaire par des étudiants
          </h3>
          <p className="text-xs text-slate-600">
            Accompagnement d&apos;élèves en difficulté par des mentors
            bénévoles.
          </p>
        </article>
        <article className="space-y-2 rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#004B9B]">
            En cours · Jacmel
          </p>
          <h3 className="text-sm font-semibold text-slate-900">
            Initiatives de développement communautaire menées par des jeunes
          </h3>
          <p className="text-xs text-slate-600">
            Petits projets locaux conçus et mis en œuvre par des groupes de
            jeunes.
          </p>
        </article>
      </div>
    </section>
  );
}

