import type { Metadata } from "next";
import Link from "next/link";

const PROJECTS = [
  {
    slug: "ateliers-education-citoyenne-port-au-prince",
    titre: "Ateliers d’éducation citoyenne dans les lycées",
    lieu: "Port-au-Prince",
    statut: "En cours",
    probleme:
      "De nombreux jeunes connaissent mal leurs droits, leurs devoirs et les mécanismes démocratiques, ce qui limite leur participation citoyenne.",
    solution:
      "Organisation d’ateliers interactifs dans les lycées, animés par des jeunes formateurs, autour de thèmes comme les droits humains, la citoyenneté active et la participation aux instances locales.",
    resultats:
      "Plusieurs centaines d’élèves sensibilisés, production de supports pédagogiques adaptés au contexte haïtien, émergence de clubs de jeunes ambassadeurs citoyens.",
  },
  {
    slug: "programme-tutorat-scolaire-cap-haitien",
    titre: "Programme de tutorat scolaire par des étudiants",
    lieu: "Cap-Haïtien",
    statut: "Terminé",
    probleme:
      "Des élèves du secondaire rencontrent des difficultés scolaires sans accompagnement régulier.",
    solution:
      "Mise en relation d’étudiants bénévoles avec des élèves pour des sessions hebdomadaires de soutien en mathématiques, français et sciences.",
    resultats:
      "Amélioration des résultats scolaires pour la majorité des élèves suivis et renforcement du lien entre université et communautés locales.",
  },
  {
    slug: "initiatives-developpement-communautaire-jacmel",
    titre: "Initiatives de développement communautaire menées par des jeunes",
    lieu: "Jacmel",
    statut: "En cours",
    probleme:
      "Des quartiers peu dotés en infrastructures et espaces d’engagement pour les jeunes.",
    solution:
      "Accompagnement méthodologique et financier de petits projets locaux conçus par des groupes de jeunes (amélioration d’espaces publics, actions de sensibilisation, etc.).",
    resultats:
      "Renforcement des capacités de gestion de projet des jeunes et amélioration visible de la vie de quartier.",
  },
];

type Params = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  return {
    title: project
      ? `${project.titre} | JP – Jeunesse et Progrès`
      : "Projet | JP – Jeunesse et Progrès",
  };
}

export default async function ProjetDetailPage({ params }: Params) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-slate-600">
          Ce projet n’a pas été trouvé. Retour à la liste des projets.
        </p>
        <Link
          href="/projets"
          className="text-sm font-semibold text-[#004B9B] hover:underline"
        >
          ← Revenir aux projets
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#004B9B]">
          {project.statut} · {project.lieu}
        </p>
        <h1 className="text-2xl font-bold text-slate-900">{project.titre}</h1>
      </section>

      <section className="grid gap-8 md:grid-cols-[1.2fr,0.8fr]">
        <div className="space-y-6">
          <div className="space-y-2 rounded-xl bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">Problème</h2>
            <p className="text-sm text-slate-600">{project.probleme}</p>
          </div>
          <div className="space-y-2 rounded-xl bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">Solution</h2>
            <p className="text-sm text-slate-600">{project.solution}</p>
          </div>
          <div className="space-y-2 rounded-xl bg-white p-5 shadow-sm">
            <h2 className="text-sm font-semibold text-slate-900">Résultats</h2>
            <p className="text-sm text-slate-600">{project.resultats}</p>
          </div>
        </div>

        <aside className="space-y-4 rounded-xl bg-white p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-slate-900">
            Soutenir ce type de projet
          </h3>
          <p className="text-xs text-slate-600">
            Vous pouvez contribuer à ce projet ou à des actions similaires en
            faisant un don ou en proposant un partenariat institutionnel.
          </p>
          <div className="flex flex-col gap-2">
            <Link
              href="/don"
              className="rounded-full bg-[#004B9B] px-4 py-2 text-center text-xs font-semibold text-white hover:bg-[#003366]"
            >
              Faire un don
            </Link>
            <Link
              href="/demande-aide"
              className="rounded-full border border-[#004B9B] px-4 py-2 text-center text-xs font-semibold text-[#004B9B] hover:bg-[#E6F0FF]"
            >
              Proposer un partenariat
            </Link>
          </div>
        </aside>
      </section>

      <Link
        href="/projets"
        className="text-xs font-semibold text-[#004B9B] hover:underline"
      >
        ← Revenir à tous les projets
      </Link>
    </div>
  );
}

