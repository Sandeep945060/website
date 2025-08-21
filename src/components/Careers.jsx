import { Link } from "react-router-dom";
import { motion } from "framer-motion"; // 👈 Import animation library

// 🎥 Local video import
import careerVideo from "../assets/video/946147-hd_1920_1080_30fps.mp4";

// 🖼️ Local job images
import img1 from "../assets/careers/html-css-collage-concept.jpg";
import img2 from "../assets/careers/php-programming-html-coding-cyberspace-concept.jpg";
import img3 from "../assets/careers/representations-user-experience-interface-design.jpg";
import img4 from "../assets/careers/corporate-management-strategy-solution-branding-concept.jpg";

// 🎠 Swiper imports
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/navigation"; // 👈 Buttons ke liye
import { Autoplay, EffectCards, Navigation } from "swiper/modules";

export default function Careers() {
  return (
    <section className="relative min-h-screen py-12 overflow-hidden">
      {/* 🎥 Background Video Wrapper (Only for hero + benefits) */}
      <div className="relative min-h-screen">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover -z-10"
        >
          <source src={careerVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Dark overlay */}
        <div className="absolute top-0 left-0 w-full h-full bg-black/50 -z-10"></div>

        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto pt-24 pb-16 px-6 text-white relative z-10">
          <motion.h1
            className="text-5xl md:text-6xl font-extrabold"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            Shape Your{" "}
            <motion.span
              className="text-sky-400 inline-block"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{
                delay: 0.5,
                duration: 0.5,
                type: "spring",
                stiffness: 200,
              }}
            >
              Future
            </motion.span>{" "}
            With Us
          </motion.h1>

          <motion.p
            className="text-lg mt-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            At CodeMechanism Infotech, we’re building the next generation of
            digital experiences. Join us and let’s innovate together.
          </motion.p>
        </div>

        {/* Benefits Section */}
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8 px-6 mb-20 relative z-10">
          {[
            {
              title: "🌎 Flexible Work",
              desc: "Work remotely or from the office with flexible timings.",
            },
            {
              title: "🚀 Career Growth",
              desc: "We invest in your skills with training & mentorship.",
            },
            {
              title: "💡 Creative Culture",
              desc: "An environment where new ideas are encouraged & valued.",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white/90 backdrop-blur-lg rounded-2xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-2"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                {item.title}
              </h3>
              <p className="text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Job Openings (No video background) */}
      <div className="bg-gradient-to-r from-sky-50 to-sky-100 py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6">
          {/* Heading */}
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">
            Open Positions
          </h2>

          {/* Job Cards */}
          <div className="grid md:grid-cols-2 gap-10">
            {[
              {
                role: "Internship",
                type: "Training",
                img: img3,
                durations: ["48 Days", "3 Months", "6 Months"],
              },
              { role: "Frontend Developer", type: "Full-time", img: img1 },
              { role: "Backend Developer", type: "Full-time", img: img2 },
              { role: "DevOps Engineer", type: "Full-time", img: img4 },
            ].map((job, idx) => (
              <div
                key={idx}
                className="relative group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-500 cursor-pointer"
              >
                {/* 🖼️ Image with Zoom Effect */}
                <img
                  src={job.img}
                  alt={job.role}
                  className="w-full h-48 object-cover transform group-hover:scale-110 transition duration-700 ease-out"
                />

                {/* ✨ Dark Overlay on Hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-500"></div>

                {/* 📄 Job Info */}
                <div className="p-6 relative z-10">
                  <h3 className="text-2xl font-semibold text-sky-600 group-hover:text-sky-400 transition">
                    {job.role}
                  </h3>
                  <p className="text-gray-500 text-sm mb-3">{job.type}</p>
                  <p className="text-gray-600 mb-4 group-hover:text-gray-800 transition">
                    Exciting opportunity to work with our innovative team.
                  </p>

                  {job.durations && (
                    <div className="mb-4 flex gap-4 text-gray-700 font-medium">
                      {job.durations.map((d, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-sky-100 rounded-lg shadow-sm text-sm"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  )}

                  <Link
                    to="/apply"
                    state={{ role: job.role }} // 👈 role bhej diya Apply component ko
                    className="inline-block px-5 py-2 bg-sky-600 text-white rounded-lg hover:bg-sky-700 group-hover:scale-105 transition transform"
                  >
                    Apply Now
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ✨ Employee Testimonials Carousel Section */}
      <div className="bg-gradient-to-r from-sky-50 to-sky-100 py-20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-16">
            What Our Team Says 💬
          </h2>

          <Swiper
            modules={[Autoplay, EffectCards, Navigation]}
            effect="cards" // 👈 Book flip effect
            grabCursor={false}
            loop={false} // 👈 Infinite loop
            navigation={true} // 👈 Next / Prev buttons
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            className="max-w-md mx-auto"
          >
            {[
              {
                name: "Aarav Sharma",
                role: "Frontend Developer",
                feedback:
                  "Joining CodeMechanism was the best decision of my career. The projects are challenging, and the team is super supportive.",
                img: "https://randomuser.me/api/portraits/men/32.jpg",
              },
              {
                name: "Priya Patel",
                role: "UI/UX Designer",
                feedback:
                  "I love the culture here! Ideas are always welcomed, and I feel my creativity is valued every single day.",
                img: "https://randomuser.me/api/portraits/women/44.jpg",
              },
              {
                name: "Rohan Verma",
                role: "Backend Engineer",
                feedback:
                  "The mentorship and learning opportunities are incredible. I’ve grown more in one year here than anywhere else before.",
                img: "https://randomuser.me/api/portraits/men/45.jpg",
              },
              {
                name: "Sneha Gupta",
                role: "HR Manager",
                feedback:
                  "Our team feels like a family. I enjoy organizing events and creating a positive workspace for everyone.",
                img: "https://randomuser.me/api/portraits/women/68.jpg",
              },
            ].map((emp, idx) => (
              <SwiperSlide key={idx}>
                <div className="bg-sky-200 p-20 rounded-3xl shadow-2xl">
                  <img
                    src={emp.img}
                    alt={emp.name}
                    className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-sky-300 shadow-lg"
                  />
                  <h3 className="text-2xl font-semibold text-gray-900">
                    {emp.name}
                  </h3>
                  <p className="text-sky-600 text-lg mb-4">{emp.role}</p>
                  <p className="text-gray-700 italic text-lg leading-relaxed">
                    “{emp.feedback}”
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}
