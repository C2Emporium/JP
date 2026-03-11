const PROJECTS = [
  {
    slug: "ateliers-education-citoyenne-port-au-prince",
    titre: "Ateliers d’éducation citoyenne dans les lycées",
    statut: "En cours",
    lieu: "Port-au-Prince",
    resume:
      "Séries d’ateliers participatifs pour renforcer la compréhension des droits, devoirs et mécanismes démocratiques.",
  },
  {
    slug: "programme-tutorat-scolaire-cap-haitien",
    titre: "Programme de tutorat scolaire par des étudiants",
    statut: "Terminé",
    lieu: "Cap-Haïtien",
    resume:
      "Accompagnement d’élèves en difficulté par des mentors bénévoles issus de l’enseignement supérieur.",
  },
  {
    slug: "initiatives-developpement-communautaire-jacmel",
    titre: "Initiatives de développement communautaire menées par des jeunes",
    statut: "En cours",
    lieu: "Jacmel",
    resume:
      "Soutien à de petits projets locaux conçus et mis en œuvre par des groupes de jeunes de quartier.",
  },
];

export const metadata = {
  title: "Nos projets | JP – Jeunesse et Progrès",
};

export default function ProjetsPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900">Nos projets</h1>
        <p className="max-w-2xl text-sm text-slate-600">
          JP – Jeunesse et Progrès accompagne des initiatives portées par les
          jeunes dans plusieurs villes d’Haïti, avec un focus sur
          l’éducation citoyenne, l’inclusion sociale et le développement
          communautaire.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {PROJECTS.map((project) => (
          <a
            key={project.slug}
            href={`/projets/${project.slug}`}
            className="space-y-2 rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-[#004B9B]">
              {project.statut} · {project.lieu}
            </p>
            <h2 className="text-sm font-semibold text-slate-900">
              {project.titre}
            </h2>
            <p className="text-xs text-slate-600">{project.resume}</p>
          </a>
        ))}
      </section>
    </div>
  );
}

