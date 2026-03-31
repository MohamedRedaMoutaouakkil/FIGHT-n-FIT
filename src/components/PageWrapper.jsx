import { motion } from "framer-motion";

const PageWrapper = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.45, ease: "easeOut" }}
    className="min-h-screen bg-gym-black pt-24"
  >
    {children}
  </motion.main>
);

export default PageWrapper;
