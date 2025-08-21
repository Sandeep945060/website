// src/components/Footer.jsx
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-r from-blue-950 via-indigo-950 to-blue-900 text-gray-300 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_#3b82f6,_transparent_50%)] opacity-30"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_#6366f1,_transparent_50%)] opacity-30"></div>

      <div className="relative max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-gray-700/50">
        
        {/* Company Info */}
        <div>
          <h2 className="text-3xl font-extrabold text-white tracking-wide">
            CodeMechanism <span className="text-blue-400">Infotech</span>
          </h2>
          <p className="mt-4 text-sm text-gray-400 leading-relaxed">
            🚀 We craft digital solutions with innovation and precision. 
            Building <span className="text-blue-400">future-ready</span> IT solutions 
            for global businesses.
          </p>
          <div className="flex space-x-4 mt-6">
            {[FaFacebookF, FaInstagram, FaLinkedinIn, FaTwitter].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="w-10 h-10 flex items-center justify-center bg-gray-800/60 hover:bg-blue-600 rounded-full transition-all duration-500 transform hover:rotate-12 hover:scale-110 shadow-md hover:shadow-blue-500/50"
              >
                <Icon className="text-white text-lg" />
              </a>
            ))}
          </div>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5 relative">
            Company
            <span className="absolute left-0 -bottom-1 w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span>
          </h3>
          <ul className="space-y-3">
            {["About Us", "Our Courses", "Terms & Conditions"].map((item, i) => (
              <li key={i}>
                <a
                  href="#"
                  className="hover:text-blue-400 hover:tracking-wide transition-all duration-300 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-blue-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Community Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5 relative">
            Community
            <span className="absolute left-0 -bottom-1 w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span>
          </h3>
          <ul className="space-y-3">
            {["Privacy Policy", "Contact Us", "Refund Policy"].map((item, i) => (
              <li key={i}>
                <a
                  href="#"
                  className="hover:text-blue-400 hover:tracking-wide transition-all duration-300 relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-0.5 after:bg-indigo-500 after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Section (Replaced Newsletter) */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-5 relative">
            Get in Touch
            <span className="absolute left-0 -bottom-1 w-12 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full"></span>
          </h3>
          <ul className="space-y-3 text-gray-400">
            <li>📍 123 Tech Park, Pune, India</li>
            <li>📞 +91 98765 43210</li>
            <li>✉️ support@codemechanism.com</li>
          </ul>
          <a
            href="mailto:support@codemechanism.com"
            className="inline-block mt-5 px-6 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 
              hover:from-indigo-500 hover:to-blue-500 text-white font-semibold shadow-md 
              hover:shadow-blue-500/40 transition-all duration-500"
          >
            Contact Us
          </a>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="relative max-w-7xl mx-auto px-6 py-5 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
        <p>© {new Date().getFullYear()} <span className="text-blue-400">CodeMechanism Infotech</span>. All Rights Reserved.</p>
        <div className="flex space-x-6 mt-3 md:mt-0">
          {["Privacy Practices", "Terms of Use", "Sitemap"].map((item, i) => (
            <a key={i} href="#" className="hover:text-blue-400 transition-colors duration-300">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
