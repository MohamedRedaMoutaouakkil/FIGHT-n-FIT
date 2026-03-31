import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/SectionTitle";

const plans = [
  { name: "MENSUEL", period: "1 mois", badge: "" },
  { name: "TRIMESTRIEL", period: "3 mois", badge: "POPULAIRE" },
  { name: "ANNUEL", period: "12 mois", badge: "MEILLEURE VALEUR" },
];

const faqs = [
  "Puis-je essayer avant de m'abonner ?",
  "Y a-t-il des cours pour debutants ?",
  "Les cours sont-ils mixtes ?",
  "Comment reserver un cours ?",
];

const MembershipPage = () => {
  return (
    <PageWrapper>
      <section className="container-main py-10">
        <SectionTitle title="NOS ABONNEMENTS" />
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`motion-card relative ${plan.badge ? "border-gym-yellow" : ""}`}
            >
              {plan.badge && (
                <span className="absolute right-4 top-4 rounded-full bg-gym-yellow px-3 py-1 text-xs font-bold text-gym-black">
                  {plan.badge}
                </span>
              )}
              <h3 className="font-display text-4xl text-gym-yellow">{plan.name}</h3>
              <p className="mt-1 text-white/70">{plan.period}</p>
              <ul className="mt-4 space-y-2 text-sm text-white/80">
                <li>✔ Acces a la salle</li>
                <li>✔ Cours collectifs inclus</li>
                <li>✔ Accompagnement coach</li>
                <li>✔ Ambiance motivante</li>
              </ul>
              <button className="btn-primary mt-6 w-full">CHOISIR</button>
            </article>
          ))}
        </div>

        <p className="mt-8 text-center text-white/80">
          Contactez-nous pour les tarifs exacts - 06 61 53 08 57
        </p>
      </section>

      <section className="container-main py-8">
        <h3 className="section-title">FAQ</h3>
        <div className="title-underline" />
        <div className="mt-6 space-y-3">
          {faqs.map((q) => (
            <details key={q} className="rounded-lg border border-white/10 bg-gym-charcoal p-4">
              <summary className="cursor-pointer font-semibold text-gym-yellow">{q}</summary>
              <p className="mt-2 text-sm text-white/70">
                Oui, notre equipe vous accompagne pour choisir la meilleure formule selon vos objectifs.
              </p>
            </details>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
};

export default MembershipPage;
