const POSTS = [
  {
    slug: "lancement-programme-mentorat-2024",
    titre: "Lancement du programme de mentorat 2024",
    date: "Janvier 2024",
    resume:
      "Une nouvelle cohorte de mentors et mentorés engagés pour la réussite scolaire et citoyenne des jeunes.",
  },
  {
    slug: "campagne-citoyenne-etablissements-scolaires",
    titre: "Campagne citoyenne dans les établissements scolaires",
    date: "Novembre 2023",
    resume:
      "Ateliers et échanges dans plusieurs établissements pour parler engagement, droits et responsabilités.",
  },
  {
    slug: "rencontres-partenaires-locaux",
    titre: "Rencontres avec des partenaires locaux",
    date: "Août 2023",
    resume:
      "Échanges avec des organisations locales et internationales pour co-construire des projets de terrain.",
  },
];

export const metadata = {
  title: "Actualités | JP – Jeunesse et Progrès",
};

export default function BlogPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900">Actualités</h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Suivez les dernières nouvelles de JP – Jeunesse et Progrès : projets
          en cours, événements, campagnes citoyennes et partenariats.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {POSTS.map((post) => (
          <a
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="space-y-2 rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md"
          >
            <p className="text-xs text-slate-500">{post.date}</p>
            <h2 className="text-sm font-semibold text-slate-900">
              {post.titre}
            </h2>
            <p className="text-xs text-slate-600">{post.resume}</p>
          </a>
        ))}
      </section>
    </div>
  );
}

