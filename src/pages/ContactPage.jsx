import { FaWhatsapp } from "react-icons/fa";
import PageWrapper from "../components/PageWrapper";
import SectionTitle from "../components/SectionTitle";

const ContactPage = () => {
  return (
    <PageWrapper>
      <section className="container-main py-10">
        <SectionTitle title="CONTACTEZ-NOUS" />
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <form className="space-y-4 rounded-xl bg-gym-charcoal p-6">
            <input className="w-full rounded border border-white/15 bg-gym-black p-3" placeholder="Nom complet" />
            <input className="w-full rounded border border-white/15 bg-gym-black p-3" placeholder="Email" type="email" />
            <input className="w-full rounded border border-white/15 bg-gym-black p-3" placeholder="Telephone" />
            <textarea className="h-36 w-full rounded border border-white/15 bg-gym-black p-3" placeholder="Message" />
            <button type="button" className="btn-primary w-full">
              ENVOYER
            </button>
          </form>

          <div className="space-y-4 rounded-xl bg-gym-gray p-6">
            <div className="rounded-lg border border-white/10 bg-gym-charcoal p-4">📍 Av. Abderrahim Bouabid, Sala Al Jadida 11100</div>
            <div className="rounded-lg border border-white/10 bg-gym-charcoal p-4">📞 06 61 53 08 57</div>
            <div className="rounded-lg border border-white/10 bg-gym-charcoal p-4">🕐 Ouvert jusqu'a 22h00</div>
            <div className="rounded-lg border border-white/10 bg-gym-charcoal p-4">⭐ Note Google: 4.6 / 5</div>
          </div>
        </div>

        <iframe
          title="gym-map"
          loading="lazy"
          className="mt-8 h-80 w-full rounded-xl border border-white/10 md:h-[420px]"
          src="https://www.google.com/maps?q=Av.+Abderrahim+Bouabid,+Sala+Al+Jadida+11100&output=embed"
        />
      </section>

      <a
        href="https://wa.me/212661530857"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-5 right-5 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gym-yellow text-2xl text-gym-black shadow-yellow"
        aria-label="WhatsApp"
      >
        <FaWhatsapp />
      </a>
    </PageWrapper>
  );
};

export default ContactPage;
