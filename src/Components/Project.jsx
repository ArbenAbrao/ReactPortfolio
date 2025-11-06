import { motion } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import banner1 from "../assets/banner1.png";
import banner2 from "../assets/banner2.png";
import banner3 from "../assets/banner3.png";
import drivline from "../assets/drivline.png";
import gosend from "../assets/gosend.png";

const projects = [
  {
    title: "Automated Attendance System",
    description:
      "Created for Domuschola International School using PHP and MySQL with Google Sheets integration.",
    image: banner1,
    link: "https://github.com/ArbenAbrao/Dis_Attendance",
    stack: ["PHP", "MySQL", "Google Sheets", "Web Integration"],
  },
  {
    title: "IoT-Based Traffic Control",
    description:
      "Simulated smart traffic system using Jetson Nano, DeepStream SDK, and Python.",
    image: banner2,
    link: "https://dejesusredjie12.wordpress.com/",
    stack: ["IoT", "Jetson Nano", "DeepStream", "Python"],
  },
  {
    title: "E-Clearance System",
    description:
      "Developed a Google Sheets-based clearance system for teachers at Domuschola International School, streamlining approvals from various departments.",
    image: banner3,
    link: "https://docs.google.com/spreadsheets/d/1L9ynSAxLGLSf1lXygeiBwXT498S2m93pWdx7C-ilijA/edit?gid=1776026001#gid=1776026001",
    stack: ["Google Sheets", "Automation", "Web System"],
  },
  {
    title: "Trucking Business Assistant App",
    description:
      "Driver attendance, real-time scheduling, and notifications for trucking operations.",
    image: drivline,
    link: "https://github.com/ArbenAbrao/DriveLine",
    stack: ["React", "Flask", "MySQL", "TailwindCSS"],
  },
  {
    title: "GoSend Digital Wallet",
    description:
      "A mobile e-wallet like GCash with QR payments, bills, and peer-to-peer transfers.",
    image: gosend,
    link: "https://github.com/ArbenAbrao/Go-Send",
    stack: ["React", "Node.js", "TailwindCSS", "MySQL"],
  },
];

function Projects() {
  const carouselRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // ✅ Auto-slide every 3 seconds
  useEffect(() => {
    if (paused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % projects.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [paused]);

  // ✅ Smooth scroll animation
  useEffect(() => {
    const carousel = carouselRef.current;
    if (carousel) {
      carousel.scrollTo({
        left: currentIndex * (window.innerWidth < 768 ? 280 : 380),
        behavior: "smooth",
      });
    }
  }, [currentIndex]);

  return (
    <section
      id="projects"
      className="bg-black text-white py-20 px-4 sm:px-8 md:px-16 overflow-hidden"
    >
      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-4xl font-bold">
          <span className="text-red-600">My Projects</span>
        </h2>
        <p className="mt-4 text-gray-400 max-w-xl mx-auto">
          Explore the projects I worked on to improve my skills and apply what I’ve learned.
        </p>
      </motion.div>

      {/* Carousel */}
      <motion.div
        ref={carouselRef}
        className="cursor-grab overflow-x-scroll scrollbar-hide flex gap-6 sm:gap-8"
        whileTap={{ cursor: "grabbing" }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {projects.map((p, i) => (
          <motion.div
            key={i}
            className="min-w-[260px] sm:min-w-[320px] md:min-w-[380px] bg-zinc-900 rounded-xl overflow-hidden shadow-lg relative group flex-shrink-0"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            viewport={{ once: true }}
          >
            <img
              src={p.image}
              alt={p.title}
              className="object-cover w-full h-52 sm:h-60 md:h-64 transition-transform duration-500 group-hover:scale-110"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex flex-col justify-end p-5 sm:p-6">
              <h3 className="text-lg sm:text-xl font-bold mb-2">{p.title}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">{p.description}</p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-2 mt-3">
                {p.stack.map((tech, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs bg-red-700/30 border border-red-600/40 rounded-full text-gray-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Learn More */}
              {p.link !== "#" && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition duration-300 text-sm"
                >
                  Learn More
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>

      <p className="text-center text-gray-500 mt-6 text-xs sm:text-sm">
        ← Swipe or hover to pause →
      </p>
    </section>
  );
}

export default Projects;
