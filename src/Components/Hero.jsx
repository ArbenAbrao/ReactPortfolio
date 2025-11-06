import { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";

function Hero() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const form = useRef();

  const toggleModal = () => setIsModalOpen(!isModalOpen);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_k0myc9s", // ✅ Your Service ID
        "template_9j657lb", // ✅ Your Template ID
        form.current,
        "qnLZSbxfL9GndRkBu" // ✅ Your Public Key
      )
      .then(
        () => {
          toast.success("✅ Message Sent Successfully!");
          form.current.reset();
          setLoading(false);
          setIsModalOpen(false);
        },
        () => {
          toast.error("❌ Failed to send. Please try again.");
          setLoading(false);
        }
      );
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center items-center px-6 md:flex-row md:gap-8 bg-black text-white font-sans"
    >
      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="mb-10 md:mb-0"
      >
        <img
          src="/images/arben.jpg"
          alt="Arben"
          className="w-64 h-80 md:w-80 md:h-[420px] object-cover rounded-[2rem] shadow-lg border border-red-600/40"
        />
      </motion.div>

      {/* Text Content */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md text-center md:text-left"
      >
        <h1 className="text-4xl md:text-5xl font-[Rajdhani] font-bold leading-tight">
          Engr. <span className="text-red-600">Arben U. Abrao</span>
        </h1>
        <p className="text-gray-300 mt-4 text-lg leading-relaxed">
          Hi there! I’m a Computer Engineering graduate from Dr. Yanga’s Colleges, Inc.
          I have a quiet passion for technology and enjoy learning how things work.
          I'm always looking for simple, creative ways to use tech to solve everyday problems.
        </p>

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex justify-center md:justify-start gap-5 mt-5 text-2xl"
        >
          <a
            href="https://www.facebook.com/arben.abrao.3"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition"
          >
            <i className="fab fa-facebook"></i>
          </a>
          <a
            href="https://github.com/ArbenAbrao"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition"
          >
            <i className="fab fa-github"></i>
          </a>
          <a
            href="https://x.com/arbennii"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition"
          >
            <i className="fab fa-x-twitter"></i>
          </a>
          <a
            href="https://www.instagram.com/a.rbnn_/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-500 transition"
          >
            <i className="fab fa-instagram"></i>
          </a>
        </motion.div>

        {/* Message Me Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleModal}
          className="inline-block mt-6 border-2 border-red-600 text-red-600 px-6 py-2 rounded-full font-semibold hover:bg-red-600 hover:text-white transition duration-300 flex items-center justify-center gap-2 w-fit mx-auto md:mx-0 shadow-lg hover:shadow-red-500/50"
        >
          <i className="fas fa-paper-plane"></i> Message me
        </motion.button>
      </motion.div>

      {/* Contact Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 z-50 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.3 }}
            className="bg-zinc-900 text-white rounded-2xl p-8 w-[90%] max-w-xl shadow-xl relative"
          >
            {/* Close Button */}
            <button
              onClick={toggleModal}
              className="absolute top-4 right-4 text-gray-400 hover:text-red-600 text-xl"
            >
              <i className="fas fa-times"></i>
            </button>

            {/* Contact Form */}
            <h1 className="text-2xl font-bold mb-6 text-center">
              <span className="text-red-600">Message</span> me here!
            </h1>
            <form ref={form} onSubmit={sendEmail} className="grid gap-5">
              <div>
                <label htmlFor="fname" className="block text-sm font-medium text-gray-300">
                  First Name
                </label>
                <input
                  type="text"
                  id="fname"
                  name="fname"
                  placeholder="Your first name.."
                  required
                  className="mt-1 w-full px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label htmlFor="lname" className="block text-sm font-medium text-gray-300">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lname"
                  name="lname"
                  placeholder="Your last name.."
                  required
                  className="mt-1 w-full px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="Your email.."
                  required
                  className="mt-1 w-full px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Write your message here..."
                  required
                  className="mt-1 w-full px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={loading}
                className={`w-full font-bold py-2 rounded-lg transition duration-300 ${
                  loading
                    ? "bg-gray-600 text-gray-300 cursor-not-allowed"
                    : "bg-red-600 text-white hover:bg-red-700"
                }`}
              >
                {loading ? "Sending..." : "Submit"}
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </section>
  );
}

export default Hero;
