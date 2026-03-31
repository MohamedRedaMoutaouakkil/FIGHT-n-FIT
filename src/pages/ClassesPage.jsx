import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { FaDumbbell } from "react-icons/fa";
import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/SectionTitle";
import { classes } from "../data/siteData";

const tabs = [
  { id: "all", label: "TOUS" },
  { id: "combat", label: "COMBAT" },
  { id: "fitness", label: "FITNESS" },
  { id: "bien-etre", label: "BIEN-ETRE" },
];

const badgeTone = {
  Debutant: "bg-emerald-500/20 text-emerald-300",
  Intermediaire: "bg-blue-500/20 text-blue-300",
  Avance: "bg-red-500/20 text-red-300",
};

const ClassesPage = () => {
  const [active, setActive] = useState("all");
  const filtered = useMemo(() => {
    if (active === "all") return classes;
    const normalized = active === "bien-etre" ? "bien-etre" : active;
    return classes.filter((item) => item.type === normalized || (active === "bien-etre" && item.type === "bien-etre"));
  }, [active]);

  return (
    <PageWrapper>
      <section className="container-main py-10">
        <SectionTitle title="NOS COURS" />
        <div className="mt-6 flex flex-wrap gap-3">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActive(tab.id)}
              className={`min-h-11 rounded-full px-5 text-sm font-semibold ${
                active === tab.id
                  ? "bg-gym-yellow text-gym-black"
                  : "border border-gym-yellow/40 text-gym-yellow hover:bg-gym-yellow/10"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <motion.article whileHover={{ scale: 1.02 }} key={item.name} className="motion-card">
              <FaDumbbell className="text-gym-yellow" />
              <h3 className="mt-3 font-display text-3xl uppercase text-white">{item.name}</h3>
              <p className="mt-1 text-sm text-white/70">Duree: {item.duration}</p>
              <span className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${badgeTone[item.level]}`}>
                {item.level}
              </span>
              <p className="mt-4 text-sm text-white/70">{item.description}</p>
              <button className="btn-primary mt-5 w-full">S'INSCRIRE</button>
            </motion.article>
          ))}
        </div>
      </section>
    </PageWrapper>
  );
};

export default ClassesPage;
