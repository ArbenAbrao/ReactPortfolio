import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import cert1 from "../assets/Cert1.png";
import cert2 from "../assets/Cert2.png";
import cert3 from "../assets/Cert3.png";
import cert4 from "../assets/Cert4.png";
import cert5 from "../assets/Cert5.png";
import cert6 from "../assets/Cert6.png";
import cert7 from "../assets/Cert7.png";
import cert8 from "../assets/Cert8.png";

const certificates = [
  { title: "Introduction to IoT and Digital Transformation", image: cert1 },
  { title: "AI Fundamentals with IBM SkillsBuild", image: cert2 },
  { title: "8th CPE Challenge and General Assembly", image: cert3 },
  { title: "Seminar: From Code To Community Impact in the Digital Era...", image: cert4 },
  { title: "Seminar: Python-Powered Robotics", image: cert5 },
  { title: "ALAB Interactive Robotic Museum Tour", image: cert6 },
  { title: "Empowering Professionals: Mechatronics and Automation", image: cert7 },
  { title: "On The Job Training", image: cert8 },
];

function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  const openModal = (cert) => {
    setSelectedCert(cert);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setSelectedCert(null);
    document.body.style.overflow = "auto";
  };

  return (
    <section
      id="certificates"
      className="bg-black text-white py-20 px-6 min-h-screen font-sans"
    >
      {/* Header */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold tracking-tight">
          <span className="text-red-600">Certificates</span> & Seminars
        </h2>
        <p className="text-gray-400 mt-3 max-w-xl mx-auto text-sm md:text-base">
          A showcase of my achievements, seminars, and professional growth.
        </p>
      </div>

      {/* Certificates Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 max-w-6xl mx-auto">
        {certificates.map((c, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            onClick={() => openModal(c)}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden shadow-lg 
                       hover:shadow-red-500/30 hover:scale-[1.02] 
                       transition-all duration-300 ease-in-out cursor-pointer group"
          >
            <div className="overflow-hidden">
              <img
                src={c.image}
                alt={c.title}
                className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className="p-3 text-center">
              <h3 className="text-base font-semibold text-red-500 leading-tight mt-1">
                {c.title}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 flex justify-center items-center z-50 px-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative bg-zinc-900 p-4 rounded-2xl shadow-2xl border border-red-600 max-w-3xl w-full"
            >
              {/* Close Button */}
              <button
                onClick={closeModal}
                className="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-2xl"
              >
                <i className="fas fa-times"></i>
              </button>

              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="rounded-xl w-full object-contain max-h-[80vh]"
              />
              <h3 className="text-center text-xl font-semibold mt-4 text-red-500">
                {selectedCert.title}
              </h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

export default Certificates;
