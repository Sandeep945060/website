import React, { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useInView,
} from "framer-motion";

export default function AboutUs() {
  const headingText = "The Right Products, Built Right.";

  // motion values for tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const ref = useRef(null);
  const inViewRef = useRef(null);
  const isInView = useInView(inViewRef, { once: false, margin: "-100px" });

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX / 10);
    y.set(offsetY / 10);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // split words
  const words = headingText.split(" ");

  return (
    <div className="bg-white text-gray-900">
      {/* Hero Section */}
      <section className="relative py-24 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          {/* Left Side */}
          <div className="space-y-6">
            {/* About Us */}
            <motion.h5
              className="text-blue-600 font-bold uppercase tracking-wide text-3xl"
              initial={{ opacity: 0, y: -30 }}
              whileInView={{ opacity: 1, y: 5 }}
              viewport={{ amount: 0.5 }}
              transition={{ duration: 1 }}
              whileHover={{ scale: 1.1, color: "#488165" }}
            >
              About Us
            </motion.h5>

            {/* Reveal + 3D Tilt Text */}
            <motion.div
              ref={inViewRef}
              className="overflow-hidden"
              initial={{ clipPath: "inset(0 100% 0 0)" }}
              animate={{
                clipPath: isInView
                  ? "inset(0 0% 0 0)" // reveal
                  : "inset(0 100% 0 0)", // hide again
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              <motion.h2
                ref={ref}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                style={{ rotateX, rotateY }}
                className="text-5xl md:text-6xl font-bold leading-tight flex flex-wrap select-none cursor-pointer"
              >
                {words.map((word, i) => (
                  <motion.span
                    key={i}
                    className="mr-3 inline-block"
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{
                      duration: 0.6,
                      delay: i * 0.2, // stagger by index
                      ease: "easeOut",
                    }}
                  >
                    {word}
                  </motion.span>
                ))}
              </motion.h2>
            </motion.div>

            {/* Paragraph */}
            <motion.p
              className="text-lg text-gray-700 max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.3 }}
              transition={{ duration: 0.8 }}
            >
              We help your business thrive with transformative software
              development. Our team delivers high-quality, scalable, and creative
              solutions that empower your growth in the digital world.
            </motion.p>
          </div>

          {/* Right Side Form */}
          <motion.div
            className="bg-white shadow-lg rounded-3xl p-8 space-y-6 border border-gray-200"
            initial={{ opacity: 0, scale: 0.8, filter: "blur(8px)" }}
            whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-black">
              Need Help with IT Services?
            </h3>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name*"
                className="w-full p-3 rounded-full border border-gray-300"
              />
              <input
                type="email"
                placeholder="Email*"
                className="w-full p-3 rounded-full border border-gray-300"
              />
              <textarea
                placeholder="Message*"
                rows="4"
                className="w-full p-3 rounded-xl border border-gray-300"
              ></textarea>
              <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-full font-semibold transition-all">
                Get in Touch
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <motion.section
        className="py-24 bg-gray-50"
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 className="text-4xl font-bold">Our Mission</h2>
          <p className="text-lg text-gray-700">
            To empower businesses with innovative, scalable, and impactful digital
            solutions that create real value and long-term success.
          </p>
        </div>
      </motion.section>

      {/* Values Section */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {["Innovation", "Integrity", "Excellence"].map((value, i) => (
            <motion.div
              key={i}
              className="bg-gray-100 p-6 rounded-2xl shadow-md text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <h3 className="text-2xl font-bold mb-2">{value}</h3>
              <p className="text-gray-600">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Vivamus
                lacinia.
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          {["Sandeep", "Rahul", "Priya"].map((name, i) => (
            <motion.div
              key={i}
              className="bg-white shadow-lg p-6 rounded-2xl"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <div className="w-24 h-24 bg-gray-300 mx-auto rounded-full mb-4"></div>
              <h4 className="text-xl font-bold">{name}</h4>
              <p className="text-gray-600">Software Engineer</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <motion.section
        className="py-24 bg-blue-600 text-white text-center"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h2 className="text-4xl font-bold mb-6">
          Let’s Build Something Amazing Together
        </h2>
        <button className="bg-white text-blue-600 px-6 py-3 rounded-full font-semibold hover:scale-105 transition">
          Contact Us
        </button>
      </motion.section>
    </div>
  );
}
