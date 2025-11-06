import { motion } from "framer-motion";
import me from "../assets/me.png"; // Ensure your image is in src/assets/

function About() {
  return (
    <>
      {/* ABOUT SECTION */}
      <section
        id="about"
        className="bg-black text-white py-20 px-5 sm:px-10 md:px-20 flex flex-col items-center"
      >
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">
            <span className="text-red-600">About Me</span>
          </h2>
        </motion.div>

        {/* Content Container */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16 max-w-6xl w-full">
          {/* Text Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="md:w-1/2 text-center md:text-left"
          >
           <h2 className="text-3xl sm:text-4xl font-bold mb-4">
  <span className="text-red-600">Hi, I'm Arben!</span>
</h2>
<p className="text-gray-300 text-sm sm:text-base leading-relaxed">
  I’m a Computer Engineering graduate from Dr. Yanga’s Colleges, Inc., with a passion for
  innovation and problem-solving. I enjoy combining design and technology to create
  meaningful digital experiences. From developing systems like automated attendance and
  e-clearance to simulating IoT traffic systems, I believe in learning by doing.
  <br />
  <br />
  I’m also a leader—serving as Secretary of the CCS Department—driven by collaboration,
  growth, and service. Whether it’s coding, designing, or leading, I’m here to build and
  inspire. 🚀
</p>


            <a
              href="#projects"
              className="inline-block mt-6 bg-red-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-700 transition duration-300 text-sm sm:text-base"
            >
              View My Projects
            </a>
          </motion.div>

          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex justify-center md:justify-end"
          >
            <motion.img
              animate={{ y: [-8, 8, -8] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              src={me}
              alt="Arben"
              className="w-56 h-72 sm:w-72 sm:h-96 md:w-96 md:h-[500px] object-cover rounded-[2rem] shadow-lg border border-red-600/40"
            />
          </motion.div>
        </div>
      </section>

      {/* QUICK FACTS SECTION */}
      <section className="bg-zinc-900 text-white py-20 px-5 sm:px-10 md:px-20">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold">
            <span className="text-red-600">Quick Facts</span>
          </h2>
          <p className="mt-4 text-gray-400 text-sm sm:text-base max-w-2xl mx-auto">
            Here are a few things that define me.
          </p>
        </motion.div>

        {/* Responsive Grid for Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
          {/* Card 1 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-black border border-red-600 rounded-2xl p-6 text-center shadow-md hover:shadow-red-600/20 transition"
          >
            <i className="fas fa-code text-3xl sm:text-4xl text-red-500 mb-4"></i>
            <h3 className="font-bold text-lg sm:text-xl mb-2">Tech Explorer</h3>
            <p className="text-gray-300 text-sm sm:text-base">
              I love building web systems and experimenting with AI, IoT, and backend logic.
            </p>
          </motion.div>

       {/* Card 2 */}
<motion.div
  whileHover={{ scale: 1.05 }}
  className="bg-black border border-red-600 rounded-2xl p-6 text-center shadow-md hover:shadow-red-600/20 transition"
>
  <i className="fas fa-users text-3xl sm:text-4xl text-red-500 mb-4"></i>
  <h3 className="font-bold text-lg sm:text-xl mb-2">Student Leader</h3>
  <p className="text-gray-300 text-sm sm:text-base">
    Led organizations like ICPEP DYCI and served as Secretary for the CCS Department.
  </p>
</motion.div>


          {/* Card 3 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-black border border-red-600 rounded-2xl p-6 text-center shadow-md hover:shadow-red-600/20 transition"
          >
            <i className="fas fa-graduation-cap text-3xl sm:text-4xl text-red-500 mb-4"></i>
            <h3 className="font-bold text-lg sm:text-xl mb-2">Consistent Achiever</h3>
            <p className="text-gray-300 text-sm sm:text-base">
              Ran for honors every year and completed multiple impactful capstone projects.
            </p>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default About;
