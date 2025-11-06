import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const skills = [
  { icon: "fab fa-java text-red-500", name: "Java", level: 50 },
  { icon: "fab fa-python text-yellow-400", name: "Python", level: 30 },
  { icon: "fas fa-code text-blue-400", name: "HTML & PHP", level: 80 },
  { icon: "fas fa-drafting-compass text-green-400", name: "AutoCAD 2D & 3D", level: 70 },
];

function Skills() {
  const [experience, setExperience] = useState(0);

  // Counter animation
  useEffect(() => {
    let count = 0;
    const interval = setInterval(() => {
      if (count >= 4) return clearInterval(interval);
      count++;
      setExperience(count);
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="skills"
      className="bg-black text-white py-20 px-6 sm:px-10 md:px-16 lg:px-24 flex items-center"
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">
            <span className="text-red-600">My Skills</span>
          </h2>
          <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            Skills reflect our knowledge
          </p>
        </motion.div>

        {/* Content */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-14 items-start mb-10">
          {/* Left Text Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 text-center md:text-left"
          >
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              Hi there! I’m{" "}
              <span className="text-red-500 font-semibold">Arben</span>, a
              programming enthusiast passionate about solving problems and
              building creative solutions. My journey in coding began with
              curiosity and has led me to explore the fundamentals of various
              languages, including Python, Java, HTML, and PHP.
            </p>

            <br />
            <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
              While my experience is rooted in the basics, I view each line of
              code I write as a stepping stone towards mastering these skills.
              I've been nurturing my talents by applying what I've learned in
              practical projects and continuously expanding my knowledge.
            </p>

            {/* Counter */}
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start mt-8 gap-2">
              <div className="text-5xl font-bold text-red-600 mr-0 sm:mr-4">
                {experience.toString().padStart(2, "0")}
              </div>
              <div className="text-sm sm:text-base leading-tight text-white text-center sm:text-left">
                Years of <br /> Experience
              </div>
            </div>

            {/* Download Button */}
            <a
              href="/Arben-CV.pdf"
              download
              className="inline-block mt-6 bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition duration-300 shadow-lg hover:shadow-red-500/40 text-sm sm:text-base"
            >
              Download CV
            </a>
          </motion.div>

          {/* Right Skill Cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6 flex-1 w-full"
          >
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.03 }}
                className="bg-[#111] rounded-xl p-5 sm:p-6 shadow-lg hover:bg-red-800/60 transition duration-300"
              >
                <div className="flex items-center gap-4">
                  <i className={`${skill.icon} text-3xl sm:text-4xl`}></i>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold">{skill.name}</h3>
                    <p className="text-xs sm:text-sm text-gray-400">
                      {skill.level}% Proficiency
                    </p>
                  </div>
                </div>
                <div className="w-full bg-gray-700 h-2 mt-4 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.2, ease: "easeInOut" }}
                    className="bg-red-500 h-full rounded-full"
                  ></motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
