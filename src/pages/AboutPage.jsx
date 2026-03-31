import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/SectionTitle";

const AboutPage = () => {
  return (
    <PageWrapper>
      <section className="container-main py-10">
        <SectionTitle title="A PROPOS DE NOUS" />
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div className="rounded-xl bg-gym-charcoal p-6">
            <p className="leading-7 text-white/85">
              FIGHT N' FIT est une salle de sport et d'arts martiaux situee a Sala Al Jadida. Nous offrons
              un environnement accueillant, dynamique et professionnel pour tous les niveaux. Notre mission:
              vous aider a repousser vos limites physiques et mentales.
            </p>
          </div>
          <div className="rounded-xl border border-gym-yellow/30 bg-gym-gray p-6">
            <h3 className="font-display text-3xl text-gym-yellow">INFOS PRATIQUES</h3>
            <ul className="mt-4 space-y-2 text-white/80">
              <li>Adresse: Av. Abderrahim Bouabid, Sala Al Jadida 11100</li>
              <li>Telephone: 06 61 53 08 57</li>
              <li>Horaires: Lun-Sam 06h-22h</li>
              <li>Note Google: 4.6 / 5 (20 avis)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="container-main py-8">
        <div className="grid gap-4 md:grid-cols-3">
          {["Discipline", "Communaute", "Excellence"].map((value) => (
            <article key={value} className="motion-card text-center">
              <h3 className="font-display text-3xl text-gym-yellow">{value}</h3>
              <p className="mt-2 text-sm text-white/70">
                Une valeur essentielle qui guide chaque entrainement chez FIGHT N' FIT.
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="container-main py-10">
        <iframe
          title="FIGHT N FIT location"
          loading="lazy"
          className="h-80 w-full rounded-xl border border-white/10 md:h-[420px]"
          src="https://www.google.com/maps?q=Av.+Abderrahim+Bouabid,+Sala+Al+Jadida+11100&output=embed"
        />
      </section>
    </PageWrapper>
  );
};

export default AboutPage;
