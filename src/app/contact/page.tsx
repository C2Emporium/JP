export const metadata = {
  title: "Contact | JP – Jeunesse et Progrès",
};

export default function ContactPage() {
  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h1 className="text-2xl font-bold text-slate-900">Contact</h1>
        <p className="max-w-2xl text-sm text-slate-600">
          Pour toute question, proposition de partenariat ou demande
          d’information complémentaire, vous pouvez utiliser ce formulaire.
        </p>
      </section>

      <section className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
        <form className="space-y-6">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-800">
                Nom complet
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-800">
                Organisation (facultatif)
              </label>
              <input
                type="text"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-800">
                Email
              </label>
              <input
                type="email"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-slate-800">
                Téléphone / WhatsApp
              </label>
              <input
                type="tel"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-800">
              Objet du message
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
            />
          </div>

          <div className="space-y-1">
            <label className="text-sm font-medium text-slate-800">
              Message
            </label>
            <textarea
              rows={5}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#004B9B] focus:outline-none focus:ring-1 focus:ring-[#004B9B]"
            />
          </div>

          <button
            type="submit"
            className="rounded-full bg-[#004B9B] px-6 py-2 text-sm font-semibold text-white shadow hover:bg-[#003366]"
          >
            Envoyer le message
          </button>
        </form>
      </section>
    </div>
  );
}

