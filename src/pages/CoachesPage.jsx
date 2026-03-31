import { FaInstagram } from "react-icons/fa6";
import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/SectionTitle";
import { coaches } from "../data/siteData";

const CoachesPage = () => {
  return (
    <PageWrapper>
      <section className="container-main py-10">
        <SectionTitle title="NOS COACHS" />
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {coaches.map((coach) => (
            <article key={coach.name} className="motion-card">
              <div className="flex h-52 items-center justify-center rounded-lg border border-gym-yellow/50 bg-gym-charcoal">
                <span className="font-display text-3xl text-gym-yellow">PHOTO</span>
              </div>
              <h3 className="mt-4 font-display text-3xl text-white">{coach.name}</h3>
              <p className="text-gym-yellow">{coach.specialty}</p>
              <p className="mt-2 text-sm text-white/70">{coach.bio}</p>
              <a href="#" className="mt-4 inline-flex text-gym-yellow" aria-label={`${coach.name} Instagram`}>
                <FaInstagram />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="container-main py-8">
        <div className="rounded-xl border border-gym-yellow/30 bg-gym-charcoal p-8 text-center">
          <p className="font-display text-4xl uppercase text-gym-yellow">
            Nos coachs sont passionnes, certifies, et devoues a votre progression.
          </p>
        </div>
      </section>
    </PageWrapper>
  );
};

export default CoachesPage;
