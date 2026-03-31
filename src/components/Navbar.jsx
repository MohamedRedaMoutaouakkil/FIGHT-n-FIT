import { motion } from "framer-motion";
import { GiBoxingGlove } from "react-icons/gi";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { navLinks } from "../data/siteData";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const baseLink =
    "relative py-2 text-sm font-medium uppercase tracking-wide text-gym-white transition hover:text-gym-yellow";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-black/80 backdrop-blur-md">
      <div className="container-main flex min-h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <GiBoxingGlove size={20} className="text-gym-yellow" />
          <span className="font-display text-3xl tracking-wide text-gym-yellow">FIGHT N' FIT</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={baseLink}>
              {({ isActive }) => (
                <>
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-0.5 w-full origin-left bg-gym-yellow transition ${
                      isActive ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Link to="/membership" className="btn-primary">
            JOIN NOW
          </Link>
        </div>

        <button
          onClick={() => setOpen((prev) => !prev)}
          className="inline-flex min-h-11 min-w-11 items-center justify-center rounded border border-gym-yellow/40 text-gym-yellow lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <HiOutlineX size={20} /> : <HiOutlineMenuAlt3 size={20} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          className="fixed right-0 top-20 h-[calc(100vh-5rem)] w-72 border-l border-white/10 bg-gym-charcoal p-6 lg:hidden"
        >
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded px-3 py-3 uppercase tracking-wide transition ${
                    isActive ? "bg-gym-yellow text-gym-black" : "text-gym-white hover:bg-gym-gray"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link to="/membership" onClick={() => setOpen(false)} className="btn-primary mt-2">
              JOIN NOW
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Navbar;
