export const metadata = {
  title: "À propos | JP – Jeunesse et Progrès",
};

export default function AProposPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900">À propos de JP</h1>
        <p className="max-w-2xl text-sm text-slate-600">
          JP – Jeunesse et Progrès est une organisation de jeunesse haïtienne
          qui travaille à renforcer le leadership des jeunes et leur
          participation au développement social, économique et citoyen du pays.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="space-y-2 rounded-xl bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Vision</h2>
          <p className="text-sm text-slate-600">
            Une Haïti où chaque jeune a les moyens de contribuer activement au
            progrès de sa communauté et de son pays.
          </p>
        </div>
        <div className="space-y-2 rounded-xl bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Mission</h2>
          <p className="text-sm text-slate-600">
            Concevoir et mettre en œuvre des projets de terrain qui renforcent
            les compétences, l’engagement citoyen et l’autonomie des jeunes,
            en partenariat avec les communautés locales.
          </p>
        </div>
        <div className="space-y-2 rounded-xl bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Valeurs</h2>
          <p className="text-sm text-slate-600">
            Solidarité, transparence, responsabilité, inclusion, innovation et
            respect de la dignité de chaque jeune.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Gouvernance & équipe
        </h2>
        <p className="max-w-2xl text-sm text-slate-600">
          L’organisation est portée par une équipe de jeunes professionnels,
          étudiants et bénévoles engagés dans la vie associative, avec des
          profils issus de l’éducation, des sciences sociales, de la gestion de
          projet et de la communication.
        </p>
      </section>
    </div>
  );
}

