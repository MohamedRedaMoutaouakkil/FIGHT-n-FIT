import { FaFacebookF, FaInstagram, FaTiktok } from "react-icons/fa6";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black">
      <div className="container-main grid gap-10 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-4xl text-gym-yellow">FIGHT N' FIT</p>
          <p className="mt-3 max-w-xs text-sm text-white/70">
            Salle de sport et arts martiaux a Sala Al Jadida, creee pour vous aider a repousser vos limites.
          </p>
        </div>

        <div>
          <h3 className="font-display text-2xl text-gym-yellow">LIENS RAPIDES</h3>
          <div className="mt-3 flex flex-col gap-2 text-sm text-white/80">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/classes">Classes</Link>
            <Link to="/coaches">Coaches</Link>
            <Link to="/schedule">Schedule</Link>
            <Link to="/reviews">Reviews</Link>
            <Link to="/membership">Membership</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>

        <div>
          <h3 className="font-display text-2xl text-gym-yellow">CONTACT</h3>
          <div className="mt-3 space-y-2 text-sm text-white/80">
            <p>Av. Abderrahim Bouabid, Sala Al Jadida 11100</p>
            <p>06 61 53 08 57</p>
            <p>Open until 22:00</p>
          </div>
          <div className="mt-4 flex items-center gap-3 text-gym-yellow">
            <a href="#" aria-label="Instagram" className="transition hover:scale-110">
              <FaInstagram />
            </a>
            <a href="#" aria-label="Facebook" className="transition hover:scale-110">
              <FaFacebookF />
            </a>
            <a href="#" aria-label="TikTok" className="transition hover:scale-110">
              <FaTiktok />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © 2025 FIGHT N' FIT — Sala Al Jadida
      </div>
    </footer>
  );
};

export default Footer;
