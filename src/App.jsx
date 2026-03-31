import { AnimatePresence } from "framer-motion";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import AboutPage from "./pages/AboutPage";
import ClassesPage from "./pages/ClassesPage";
import CoachesPage from "./pages/CoachesPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import MembershipPage from "./pages/MembershipPage";
import ReviewsPage from "./pages/ReviewsPage";
import SchedulePage from "./pages/SchedulePage";

function App() {
  const location = useLocation();

  return (
    <div className="bg-gym-black text-gym-white">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/classes" element={<ClassesPage />} />
          <Route path="/coaches" element={<CoachesPage />} />
          <Route path="/schedule" element={<SchedulePage />} />
          <Route path="/reviews" element={<ReviewsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/membership" element={<MembershipPage />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </div>
  );
}

export default App;
