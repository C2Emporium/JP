export function PartnersSection() {
  return (
    <section className="space-y-4">
      <h2 className="text-lg font-semibold text-slate-900">
        Ils nous font confiance
      </h2>
      <p className="text-sm text-slate-600">
        Des partenaires éducatifs, associatifs et communautaires qui soutiennent
        les initiatives de la jeunesse.
      </p>
      <div className="flex flex-wrap gap-4 rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex h-12 flex-1 items-center justify-center rounded-lg bg-slate-50 text-xs font-medium text-slate-500">
          Logo partenaire 1
        </div>
        <div className="flex h-12 flex-1 items-center justify-center rounded-lg bg-slate-50 text-xs font-medium text-slate-500">
          Logo partenaire 2
        </div>
        <div className="flex h-12 flex-1 items-center justify-center rounded-lg bg-slate-50 text-xs font-medium text-slate-500">
          Logo partenaire 3
        </div>
      </div>
    </section>
  );
}

