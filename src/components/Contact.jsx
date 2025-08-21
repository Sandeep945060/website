// src/pages/Contact.jsx
import React from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaInstagram,
  FaLinkedin,
} from "react-icons/fa";
import Globe from "../components/Globe";

export default function Contact() {
  return (
    <div className="relative w-full min-h-screen flex items-center justify-center bg-gray-950 overflow-hidden">
      {/* Background video (optional) */}
      <video
        className="absolute top-0 left-0 w-full h-full object-cover opacity-20"
        autoPlay
        loop
        muted
      >
        <source src="/src/assets/video/8947-215890483.mp4" type="video/mp4" />
      </video>

      {/* gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-sky-900/40 via-purple-900/30 to-cyan-700/40 mix-blend-overlay"></div>

      <div className="relative z-10 w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-10 p-6">
        {/* Left: form */}
        <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/10 shadow-2xl">
          <h2 className="text-4xl font-extrabold bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent mb-6">
            Get in Touch
          </h2>
          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-4 rounded-xl bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-4 rounded-xl bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
            />
            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-4 rounded-xl bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
            ></textarea>
            <button
              type="submit"
              className="px-6 py-3 w-full bg-gradient-to-r from-sky-500 to-purple-600 text-white font-semibold rounded-xl hover:scale-105 transition transform shadow-lg shadow-sky-500/30"
            >
              ✨ Send Message
            </button>
          </form>

          {/* quick info */}
          <div className="mt-8 space-y-3 text-gray-200">
            <p className="flex items-center gap-3">
              <FaMapMarkerAlt className="text-cyan-300" /> Chandigarh, India
            </p>
            <p className="flex items-center gap-3">
              <FaPhoneAlt className="text-green-300" /> +91 98765 43210
            </p>
            <p className="flex items-center gap-3">
              <FaEnvelope className="text-pink-300" /> info@codemechanis.com
            </p>
            <div className="flex gap-5 text-2xl pt-2">
              <a href="#" className="hover:text-blue-400 transition transform hover:scale-125"><FaFacebookF /></a>
              <a href="#" className="hover:text-pink-400 transition transform hover:scale-125"><FaInstagram /></a>
              <a href="#" className="hover:text-sky-400 transition transform hover:scale-125"><FaLinkedin /></a>
            </div>
          </div>
        </div>

        {/* Right: 3D Earth with popout map */}
        <div className="relative">
          <h3 className="text-center md:text-left text-gray-200 mb-4 tracking-wider">
            🌍 Our Global Presence
          </h3>
          <Globe />
          <p className="mt-4 text-center md:text-left text-sm text-gray-400">
            Hover near the pin to see our location card pop out.
          </p>
        </div>
      </div>
    </div>
  );
}
