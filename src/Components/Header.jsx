import { useState } from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion, AnimatePresence } from "framer-motion";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  // Smooth scroll and close sidebar
  const handleNavClick = (id) => {
    setIsOpen(false);
    const el = document.querySelector(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Overlay for Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      <header className="fixed top-0 left-0 w-full bg-black/80 backdrop-blur-md border-b border-red-600/30 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
          {/* Logo / Typewriter Name */}
          <h1 className="text-lg sm:text-xl font-bold text-red-600 whitespace-nowrap">
            <Typewriter
              words={["Arben A."]}
              loop={0}
              cursor
              cursorStyle="|"
              typeSpeed={120}
              deleteSpeed={80}
              delaySpeed={1500}
            />
          </h1>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6 text-gray-300 text-sm lg:text-base">
            <a href="#about" className="hover:text-red-500 transition">
              About
            </a>
            <a href="#skills" className="hover:text-red-500 transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-red-500 transition">
              Projects
            </a>
            <a href="#certificates" className="hover:text-red-500 transition">
              Certificates
            </a>
            <a href="#contact" className="hover:text-red-500 transition">
              Contact
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-gray-300 hover:text-red-500 text-2xl focus:outline-none transition"
            aria-label={isOpen ? "Close menu" : "Open menu"}
          >
            {isOpen ? (
              <i className="fas fa-times"></i>
            ) : (
              <i className="fas fa-bars"></i>
            )}
          </button>
        </div>

        {/* Mobile Sidebar */}
        <AnimatePresence>
          {isOpen && (
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed top-0 right-0 w-3/4 sm:w-2/3 max-w-xs h-full bg-black/95 border-l border-red-600/30 z-50 flex flex-col items-center pt-20 space-y-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-5 right-6 text-gray-400 hover:text-red-500 text-2xl"
                aria-label="Close menu"
              >
                <i className="fas fa-times"></i>
              </button>

              {/* Sidebar Navigation */}
              <nav className="flex flex-col items-start space-y-6 text-gray-300 text-lg sm:text-base">
                <button
                  onClick={() => handleNavClick("#hero")}
                  className="flex items-center gap-3 hover:text-red-500 transition"
                >
                  <i className="fas fa-home text-xl"></i> Home
                </button>
                <button
                  onClick={() => handleNavClick("#about")}
                  className="flex items-center gap-3 hover:text-red-500 transition"
                >
                  <i className="fas fa-user text-xl"></i> About
                </button>
                <button
                  onClick={() => handleNavClick("#projects")}
                  className="flex items-center gap-3 hover:text-red-500 transition"
                >
                  <i className="fas fa-folder-open text-xl"></i> Projects
                </button>
                <button
                  onClick={() => handleNavClick("#certificates")}
                  className="flex items-center gap-3 hover:text-red-500 transition"
                >
                  <i className="fas fa-graduation-cap text-xl"></i> Certificates
                </button>
                <button
                  onClick={() => handleNavClick("#skills")}
                  className="flex items-center gap-3 hover:text-red-500 transition"
                >
                  <i className="fas fa-tools text-xl"></i> Skills
                </button>
                <button
                  onClick={() => handleNavClick("#contact")}
                  className="flex items-center gap-3 hover:text-red-500 transition"
                >
                  <i className="fas fa-envelope text-xl"></i> Contact
                </button>
              </nav>
            </motion.aside>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

export default Header;
