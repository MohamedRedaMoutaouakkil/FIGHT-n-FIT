import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/SectionTitle";

const days = ["Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const slots = ["06h", "08h", "10h", "12h", "17h", "19h", "21h"];

const plan = {
  "06h-Lundi": "Fitness - Yassine",
  "08h-Mardi": "Boxe - Oumaima",
  "10h-Mercredi": "Aerobic - Salma",
  "12h-Jeudi": "Musculation - Yassine",
  "17h-Vendredi": "Kick-Boxing - Oumaima",
  "19h-Samedi": "Cardio Combat - Salma",
  "21h-Mardi": "Auto-Defense - Oumaima",
};

const SchedulePage = () => {
  return (
    <PageWrapper>
      <section className="container-main py-10">
        <SectionTitle title="PLANNING DES COURS" />
        <div className="mt-8 overflow-x-auto rounded-xl border border-white/10">
          <table className="min-w-[780px] w-full border-collapse text-sm">
            <thead>
              <tr className="bg-gym-charcoal">
                <th className="border border-white/10 p-3 text-left text-gym-yellow">Horaire</th>
                {days.map((day) => (
                  <th key={day} className="border border-white/10 p-3 text-left text-gym-yellow">
                    {day}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {slots.map((slot) => (
                <tr key={slot}>
                  <td className="border border-white/10 bg-gym-charcoal p-3 font-semibold">{slot}</td>
                  {days.map((day) => {
                    const key = `${slot}-${day}`;
                    const value = plan[key];
                    return (
                      <td
                        key={key}
                        className={`border border-white/10 p-3 ${
                          value ? "bg-gym-yellow text-gym-black font-semibold" : "bg-gym-gray text-white/50"
                        }`}
                      >
                        {value || "-"}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-white/70">
          Les horaires peuvent changer - contactez-nous au 06 61 53 08 57 pour confirmation.
        </p>
      </section>
    </PageWrapper>
  );
};

export default SchedulePage;
