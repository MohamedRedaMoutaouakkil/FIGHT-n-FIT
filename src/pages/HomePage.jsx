import { motion } from "framer-motion";
import { FaDumbbell, FaFire, FaUserShield, FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import AnimatedCounter from "../components/AnimatedCounter";
import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/SectionTitle";

const words = ["PUSH", "YOUR", "LIMITS."];

const HomePage = () => {
  return (
    <PageWrapper>
      <section className="bg-hero">
        <div className="container-main flex min-h-[85vh] flex-col justify-center py-20">
          <h1 className="font-display text-6xl uppercase leading-[0.9] text-white sm:text-7xl md:text-8xl">
            {words.map((word, i) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.45 }}
                className="mr-4 inline-block"
              >
                {word}
              </motion.span>
            ))}
            <span className="mt-4 block text-gym-yellow">FIGHT FOR YOUR FITNESS.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-white/80">
            Salle de sport et arts martiaux a Sala Al Jadida - rejoignez une communaute qui vous pousse a
            donner le meilleur.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/membership" className="btn-primary">
              REJOINDRE MAINTENANT
            </Link>
            <Link to="/classes" className="btn-outline">
              VOIR LES COURS
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gym-yellow py-8">
        <div className="container-main grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <AnimatedCounter value={20} suffix="+" />
            <p className="text-center text-sm font-semibold text-gym-black">Avis positifs</p>
          </div>
          <div>
            <AnimatedCounter value={46} />
            <p className="text-center text-sm font-semibold text-gym-black">Note 4.6 / 5</p>
          </div>
          <div>
            <AnimatedCounter value={6} />
            <p className="text-center text-sm font-semibold text-gym-black">Cours varies</p>
          </div>
          <div>
            <AnimatedCounter value={3} />
            <p className="text-center text-sm font-semibold text-gym-black">Coaches certifies</p>
          </div>
        </div>
      </section>

      <section className="container-main py-16">
        <SectionTitle title="POURQUOI NOUS CHOISIR ?" centered />
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { icon: <FaDumbbell />, title: "Coaches Pro", desc: "Des instructeurs passionnes et certifies." },
            {
              icon: <FaFire />,
              title: "Ambiance Motivante",
              desc: "Une energie unique qui vous pousse a depasser vos limites.",
            },
            {
              icon: <FaUserShield />,
              title: "Cours Varies",
              desc: "Fitness, boxe, aerobic, auto-defense et plus.",
            },
          ].map((item) => (
            <motion.article whileHover={{ scale: 1.02 }} key={item.title} className="motion-card text-center">
              <div className="mx-auto mb-3 w-fit text-2xl text-gym-yellow">{item.icon}</div>
              <h3 className="font-display text-3xl text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-white/70">{item.desc}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="container-main py-8">
        <SectionTitle title="NOS COURS" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Boxe Anglaise", "Technique et puissance pour tous niveaux"],
            ["Kick-Boxing", "Intensite, coordination et mental"],
            ["Aerobic", "Cardio rythme et energie collective"],
            ["Auto-Defense", "Confiance et reflexes utiles au quotidien"],
          ].map(([title, desc]) => (
            <motion.div key={title} whileHover={{ scale: 1.02 }} className="motion-card">
              <h3 className="font-display text-3xl text-gym-yellow">{title}</h3>
              <p className="mt-2 text-sm text-white/70">{desc}</p>
              <Link to="/classes" className="mt-4 inline-block text-sm text-gym-yellow underline">
                En savoir plus
              </Link>
            </motion.div>
          ))}
        </div>
        <div className="mt-8">
          <Link to="/classes" className="btn-primary">
            VOIR TOUS LES COURS
          </Link>
        </div>
      </section>

      <section className="container-main py-16">
        <SectionTitle title="CE QUE DISENT NOS MEMBRES" centered />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {[
            "La coach est vraiment au top, tres pro et attentive a chacune...",
            "FIGHT N' FIT offre une atmosphere dynamique et motivante...",
          ].map((text, idx) => (
            <article key={idx} className="motion-card">
              <div className="mb-2 flex text-gym-yellow">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} />
                ))}
              </div>
              <p className="text-white/80">{text}</p>
              <p className="mt-3 text-sm text-gym-yellow">{idx === 0 ? "Radia Benayda" : "rajae ihiss"}</p>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link to="/reviews" className="btn-outline">
            VOIR TOUS LES AVIS
          </Link>
        </div>
      </section>

      <section className="bg-gym-yellow py-12">
        <div className="container-main flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <h3 className="font-display text-5xl text-gym-black">PRET A COMMENCER ?</h3>
          <Link to="/membership" className="rounded-md bg-black px-7 py-3 font-semibold text-gym-yellow">
            VOIR NOS ABONNEMENTS
          </Link>
        </div>
      </section>
    </PageWrapper>
  );
};

export default HomePage;
