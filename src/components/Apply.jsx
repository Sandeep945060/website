import { useState } from "react";
import { useLocation } from "react-router-dom";

export default function Apply() {
  const location = useLocation();
  const [selectedRole, setSelectedRole] = useState(
    location.state?.role || "Select Role"
  );

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 text-white overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-sky-900 via-black to-sky-700 opacity-80 -z-10"></div>

      {/* Form Container */}
      <div className="bg-white/10 backdrop-blur-xl p-10 rounded-3xl shadow-2xl w-full max-w-2xl border border-white/20">
        <h1 className="text-4xl font-extrabold text-center mb-6 text-sky-400 tracking-wide drop-shadow-lg">
          🚀 Apply Now
        </h1>
        <p className="text-center text-gray-300 mb-8 leading-relaxed">
          Fill the form below and become part of{" "}
          <span className="font-semibold text-sky-400">
            CodeMechanism Infotech
          </span>
        </p>

        {/* Form */}
        <form className="space-y-6">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full px-4 py-3 rounded-lg bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
          />

          <input
            type="email"
            placeholder="Email Address"
            className="w-full px-4 py-3 rounded-lg bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
          />

          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full px-4 py-3 rounded-lg bg-black/40 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
          >
            <option className="text-black">Select Role</option>
            <option className="text-black">Internship</option>
            <option className="text-black">Frontend Developer</option>
            <option className="text-black">Backend Developer</option>
            <option className="text-black">UI/UX Designer</option>
            <option className="text-black">Digital Marketing</option>
            <option className="text-black">DevOps Engineer</option>
          </select>

          <input
            type="file"
            className="w-full px-4 py-3 rounded-lg bg-black/40 text-white focus:outline-none focus:ring-2 focus:ring-sky-500 transition file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-sky-500 file:text-white hover:file:bg-sky-600"
          />

          <textarea
            rows="4"
            placeholder="Why do you want to join us?"
            className="w-full px-4 py-3 rounded-lg bg-black/40 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-sky-500 transition"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3 rounded-lg shadow-lg transition transform hover:scale-105 hover:shadow-sky-500/40 active:scale-95"
          >
            ✨ Submit Application
          </button>
        </form>
      </div>
    </section>
  );
}
