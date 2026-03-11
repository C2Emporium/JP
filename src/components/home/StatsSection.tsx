const stats = [
  { label: "Jeunes mobilisés", value: "250+" },
  { label: "Projets menés", value: "12" },
  { label: "Communes touchées", value: "4" },
];

export function StatsSection() {
  return (
    <section className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
      <h2 className="text-lg font-semibold text-slate-900">
        Nos chiffres clés
      </h2>
      <p className="mt-1 text-sm text-slate-600">
        Des actions concrètes portées par et pour la jeunesse haïtienne.
      </p>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="space-y-1">
            <div className="text-2xl font-bold text-[#004B9B]">
              {stat.value}
            </div>
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

