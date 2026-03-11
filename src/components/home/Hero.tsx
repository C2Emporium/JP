import Link from "next/link";
import Image from "next/image";

export function Hero() {
  return (
    <section className="grid gap-10 md:grid-cols-[1.2fr,1fr] md:items-center">
      <div className="space-y-6">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#004B9B] md:text-base">
          ORGANISATION DE JEUNESSE EN HAÏTI
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
          Mobiliser la jeunesse haïtienne pour un progrès social durable.
        </h1>
        <p className="max-w-xl text-sm text-slate-600 md:text-base">
          JP – Jeunesse et Progrès accompagne les jeunes dans des projets
          d&apos;éducation citoyenne, d&apos;inclusion sociale et de
          développement communautaire dans plusieurs villes d&apos;Haïti.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/projets"
            className="rounded-full bg-[#004B9B] px-5 py-2 text-sm font-semibold text-white shadow hover:bg-[#003366]"
          >
            Découvrir nos projets
          </Link>
          <Link
            href="/don"
            className="rounded-full border border-[#004B9B] px-5 py-2 text-sm font-semibold text-[#004B9B] hover:bg-[#E6F0FF]"
          >
            Faire un don
          </Link>
        </div>
      </div>

      <div className="relative h-56 overflow-hidden rounded-2xl bg-slate-200 md:h-72">
        <Image
          src="/african-kid-enjoying-life.jpg"
          alt="Jeunes engagés dans un projet communautaire en Haïti"
          fill
          className="object-cover"
          priority
        />
      </div>
    </section>
  );
}

