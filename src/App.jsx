export default function ObjectifEtudesInternationalesSite() {
  const services = [
    {
      title: "Étude de dossier",
      price: "100 €",
      items: [
        "Analyse du parcours académique (notes, diplômes)",
        "Évaluation de la cohérence du projet d'études",
        "Orientation vers les universités et les programmes adaptés",
        "Identification des points faibles du dossier",
        "Recommandations personnalisées",
      ],
      note: "Livrable : analyse détaillée et stratégie personnalisée.",
    },
    {
      title: "Accompagnement à l’admission",
      price: "300 € à 500 €",
      items: [
        "Sélection stratégique des universités et des programmes",
        "Constitution du dossier académique",
        "Optimisation du CV académique",
        "Correction de la lettre de motivation",
        "Assistance dans la soumission et le suivi des candidatures",
      ],
      note: "Paiement en deux fois possible (début et fin de prestation).",
    },
    {
      title: "Accompagnement global",
      price: "500 € à 800 €",
      items: [
        "Accompagnement complet de A à Z",
        "Assistance dans la préparation des documents administratifs",
        "Conseils sur la procédure de visa (sans substitution à un professionnel agréé)",
        "Suivi personnalisé (WhatsApp / appels)",
        "Préparation avant le départ",
      ],
      note: "Paiement en deux fois possible (début et fin de prestation).",
    },
  ];

  const conditions = [
    "Les frais officiels (universités, visa, biométrie, etc.) sont payés directement par l’étudiant.",
    "Service d’accompagnement académique uniquement (non consultant en immigration).",
    "Aucune garantie d’admission ni d’obtention de visa.",
    "Les dossiers sont sélectionnés après une étude préalable.",
  ];

  const engagements = [
    "Accompagnement sérieux et structuré",
    "Transparence et honnêteté",
    "Confidentialité totale",
    "Objectif : maximiser vos chances de réussite",
    "Sélection rigoureuse des dossiers pour garantir un accompagnement de qualité",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <section className="bg-gradient-to-br from-blue-950 via-blue-800 to-cyan-700 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:px-10">
          <div className="max-w-3xl">
            <p className="mb-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm backdrop-blur">
              Accompagnement académique personnalisé
            </p>
            <h1 className="text-4xl font-bold tracking-tight md:text-6xl">
              Objectif Études Internationales
            </h1>
            <p className="mt-4 text-lg leading-8 text-blue-50 md:text-xl">
              Un accompagnement structuré, rigoureux et personnalisé pour maximiser vos chances d’admission et construire un projet d’études solide en France, au Canada et à l’international.
            </p>
            <div className="mt-6 rounded-2xl border border-white/15 bg-white/10 p-5 shadow-lg backdrop-blur-sm">
              <p className="font-semibold text-cyan-100">
                Spécialisation France et Canada, avec orientation possible vers d’autres destinations selon votre profil.
              </p>
              <p className="mt-2 text-sm text-blue-100">
                Alioune BA — Doctorant en mathématiques (France)
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="mailto:aliouneba2305@gmail.com"
                className="rounded-2xl bg-white px-6 py-3 font-medium text-blue-900 shadow hover:opacity-95"
              >
                Me contacter par email
              </a>
              <a
                href="https://wa.me/33745652773"
                className="rounded-2xl border border-white/30 px-6 py-3 font-medium text-white hover:bg-white/10"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-xl font-semibold text-blue-900">{service.title}</h2>
                <span className="rounded-full bg-cyan-50 px-3 py-1 text-sm font-semibold text-cyan-700">
                  {service.price}
                </span>
              </div>
              <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
                {service.items.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-2 h-2 w-2 rounded-full bg-cyan-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                {service.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 pb-16 md:grid-cols-2 md:px-10">
        <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-semibold text-blue-900">Conditions importantes</h3>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
            {conditions.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-blue-700" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200">
          <h3 className="text-2xl font-semibold text-blue-900">Engagement</h3>
          <ul className="mt-5 space-y-3 text-sm leading-6 text-slate-700">
            {engagements.map((item) => (
              <li key={item} className="flex gap-3">
                <span className="mt-2 h-2 w-2 rounded-full bg-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20 md:px-10">
        <div className="rounded-[2rem] bg-gradient-to-r from-slate-900 to-blue-900 p-8 text-white shadow-xl md:p-10">
          <div className="grid gap-8 md:grid-cols-2 md:items-center">
            <div>
              <h3 className="text-3xl font-semibold">Parlons de votre projet d’études</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200 md:text-base">
                Disponible pour l’étude de dossier et l’accompagnement personnalisé sur rendez-vous. Construisons ensemble un projet d’études solide et ambitieux en France, au Canada et à l’international.
              </p>
            </div>
            <div className="rounded-3xl bg-white/10 p-6 backdrop-blur-sm">
              <div className="space-y-3 text-sm md:text-base">
                <p>
                  <span className="font-semibold text-cyan-200">Email :</span>{" "}
                  <a href="mailto:aliouneba2305@gmail.com" className="underline underline-offset-4">
                    aliouneba2305@gmail.com
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-cyan-200">WhatsApp :</span>{" "}
                  <a href="https://wa.me/33745652773" className="underline underline-offset-4">
                    +33 7 45 65 27 73
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}