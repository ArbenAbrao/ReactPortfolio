import { useRef, useState } from "react";
import emailjs from "emailjs-com";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function Contact() {
  const form = useRef();
  const [loading, setLoading] = useState(false);

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_k0myc9s", // ✅ Your EmailJS Service ID
        "template_9j657lb", // ✅ Your EmailJS Template ID
        form.current,
        "qnLZSbxfL9GndRkBu" // ✅ Your Public Key
      )
      .then(
        () => {
          toast.success("✅ Message Sent Successfully!", {
            theme: "dark",
            style: { backgroundColor: "#16a34a", color: "#fff" },
          });
          form.current.reset();
          setLoading(false);
        },
        () => {
          toast.error("❌ Failed to send. Please try again.", {
            theme: "dark",
            style: { backgroundColor: "#dc2626", color: "#fff" },
          });
          setLoading(false);
        }
      );
  };

  return (
    <section className="bg-black text-white min-h-screen py-20 px-6 flex items-center justify-center">
      <div className="w-full max-w-3xl">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold">
            <span className="text-red-600">Message</span> me here!
          </h1>
          <p className="mt-4 text-gray-400 max-w-xl mx-auto">
            Feel free to reach out for collaborations, projects, or just to say hi!
          </p>
        </div>

        {/* Form */}
        <div className="bg-zinc-900 rounded-2xl shadow-xl p-8">
          <form ref={form} onSubmit={sendEmail} className="grid gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-300">First Name</label>
              <input
                type="text"
                name="fname"
                placeholder="Your first name.."
                required
                className="mt-1 w-full px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300">Last Name</label>
              <input
                type="text"
                name="lname"
                placeholder="Your last name.."
                required
                className="mt-1 w-full px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300">Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Your email.."
                required
                className="mt-1 w-full px-4 py-2 rounded-lg bg-zinc-800 text-white border border-zinc-700 focus:outline-none focus:ring-2 focus:ring-red-600"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300">Message</label>
              <textarea
                name="message"
                rows="5"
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
                  : "bg-red-600 hover:bg-red-700 text-white"
              }`}
            >
              {loading ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </div>

      <ToastContainer position="bottom-right" autoClose={3000} />
    </section>
  );
}

export default Contact;
