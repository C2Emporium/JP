import type { Metadata } from "next";
import Link from "next/link";

const POSTS = [
  {
    slug: "lancement-programme-mentorat-2024",
    titre: "Lancement du programme de mentorat 2024",
    date: "Janvier 2024",
    contenu:
      "Le programme de mentorat 2024 réunit des étudiants, jeunes professionnels et lycéens autour d’un accompagnement personnalisé. Les mentors soutiennent les jeunes dans leurs choix scolaires, professionnels et citoyens, à travers des rencontres régulières, des ateliers thématiques et des activités collectives.",
  },
  {
    slug: "campagne-citoyenne-etablissements-scolaires",
    titre: "Campagne citoyenne dans les établissements scolaires",
    date: "Novembre 2023",
    contenu:
      "La campagne citoyenne mise en place par JP – Jeunesse et Progrès a permis d’intervenir dans plusieurs établissements scolaires avec des ateliers interactifs sur les droits, les devoirs, la participation démocratique et la lutte contre les discours de haine.",
  },
  {
    slug: "rencontres-partenaires-locaux",
    titre: "Rencontres avec des partenaires locaux",
    date: "Août 2023",
    contenu:
      "L’équipe de JP – Jeunesse et Progrès a organisé une série de rencontres avec des organisations locales et internationales, afin d’identifier des synergies possibles et de renforcer l’impact des projets de jeunesse sur le terrain.",
  },
];

type Params = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);
  return {
    title: post
      ? `${post.titre} | JP – Jeunesse et Progrès`
      : "Article | JP – Jeunesse et Progrès",
  };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = POSTS.find((p) => p.slug === slug);

  if (!post) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-slate-600">
          Cet article n’a pas été trouvé. Retour à la liste des actualités.
        </p>
        <Link
          href="/blog"
          className="text-sm font-semibold text-[#004B9B] hover:underline"
        >
          ← Revenir aux actualités
        </Link>
      </div>
    );
  }

  return (
    <article className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs text-slate-500">{post.date}</p>
        <h1 className="text-2xl font-bold text-slate-900">{post.titre}</h1>
      </header>
      <section className="space-y-3 rounded-2xl bg-white p-6 text-sm text-slate-700 shadow-sm">
        <p>{post.contenu}</p>
      </section>
      <Link
        href="/blog"
        className="text-xs font-semibold text-[#004B9B] hover:underline"
      >
        ← Revenir aux actualités
      </Link>
    </article>
  );
}

