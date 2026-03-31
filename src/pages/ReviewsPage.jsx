import { FaStar } from "react-icons/fa";
import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/SectionTitle";
import { reviews } from "../data/siteData";

const ReviewsPage = () => {
  return (
    <PageWrapper>
      <section className="container-main py-10">
        <SectionTitle title="AVIS DE NOS MEMBRES" />
        <div className="mt-8 rounded-xl border border-gym-yellow/40 bg-gym-charcoal p-6 text-center">
          <p className="font-display text-7xl text-gym-yellow">4.6</p>
          <div className="mt-2 flex justify-center gap-1 text-gym-yellow">
            {Array.from({ length: 5 }).map((_, i) => (
              <FaStar key={i} />
            ))}
          </div>
          <p className="mt-2 text-white/70">Base sur 20 avis Google</p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <article key={review.name} className="motion-card">
              <h3 className="font-display text-3xl text-white">{review.name}</h3>
              <div className="mt-2 flex gap-1 text-gym-yellow">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="mt-2 text-xs text-white/50">{review.date}</p>
              <p className="mt-4 text-sm text-white/80">{review.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-10 rounded-xl bg-gym-yellow p-6 text-center">
          <p className="font-display text-4xl text-gym-black">Partagez votre experience - Laissez un avis sur Google</p>
          <a
            href="https://maps.google.com/?q=Av.+Abderrahim+Bouabid,+Sala+Al+Jadida+11100"
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex rounded-md bg-black px-6 py-3 font-semibold text-gym-yellow"
          >
            LAISSER UN AVIS
          </a>
        </div>
      </section>
    </PageWrapper>
  );
};

export default ReviewsPage;
