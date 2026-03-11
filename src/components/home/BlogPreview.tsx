export function BlogPreview() {
  return (
    <section className="space-y-4">
      <div className="flex items-baseline justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Sur le terrain
          </h2>
          <p className="text-sm text-slate-600">
            Actualités et retours d&apos;expérience de nos actions.
          </p>
        </div>
        <a
          href="/blog"
          className="hidden text-sm font-medium text-[#004B9B] hover:underline md:inline"
        >
          Voir toutes les actualités
        </a>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <article className="space-y-1 rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-slate-500">Janvier 2024</p>
          <h3 className="text-sm font-semibold text-slate-900">
            Lancement du programme de mentorat 2024
          </h3>
          <p className="text-xs text-slate-600">
            Une nouvelle cohorte de mentors et mentorés engagés pour la
            réussite scolaire.
          </p>
        </article>
        <article className="space-y-1 rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-slate-500">Novembre 2023</p>
          <h3 className="text-sm font-semibold text-slate-900">
            Campagne citoyenne dans les établissements scolaires
          </h3>
          <p className="text-xs text-slate-600">
            Des ateliers interactifs pour parler engagement, droits et
            responsabilité des jeunes.
          </p>
        </article>
        <article className="space-y-1 rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs text-slate-500">Août 2023</p>
          <h3 className="text-sm font-semibold text-slate-900">
            Rencontres avec des partenaires locaux
          </h3>
          <p className="text-xs text-slate-600">
            Échanges avec des organisations locales pour co-construire des
            projets de terrain.
          </p>
        </article>
      </div>
    </section>
  );
}

