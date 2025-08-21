// Training.jsx
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Training() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".card", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });

      gsap.from(".heading", {
        opacity: 0,
        y: -40,
        duration: 1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 90%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const trainings = [
    {
      title: "Web Development",
      desc: "Learn HTML, CSS, JavaScript, React and become a full-stack developer.",
      icon: "💻",
    },
    {
      title: "Data Analytics",
      desc: "Master Python, SQL, Power BI, and Excel for data-driven decisions.",
      icon: "📊",
    },
    {
      title: "AI & Machine Learning",
      desc: "Hands-on training on ML, DL, and AI projects with real-world datasets.",
      icon: "🤖",
    },
    {
      title: "Cloud Computing",
      desc: "Learn AWS, Azure, and DevOps tools to manage cloud infrastructure.",
      icon: "☁️",
    },
  ];

  return (
    <section
      ref={sectionRef}
      className="bg-gradient-to-r from-blue-50 via-white to-blue-100 py-16 px-6"
    >
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="heading text-4xl font-bold text-blue-900 mb-4">
          Our Training Programs
        </h2>
        <p className="text-lg text-gray-600">
          Upskill yourself with{" "}
          <span className="font-semibold text-blue-700">
            Codemechanisam Infotech
          </span>{" "}
          and get industry-ready.
        </p>
      </div>

      {/* Cards */}
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 max-w-7xl mx-auto">
        {trainings.map((training, index) => (
          <div
            key={index}
            className="card bg-white rounded-2xl shadow-lg p-6 text-center hover:scale-105 hover:shadow-2xl transition-transform duration-300"
          >
            <div className="text-5xl mb-4">{training.icon}</div>
            <h3 className="text-xl font-semibold text-blue-800 mb-2">
              {training.title}
            </h3>
            <p className="text-gray-600">{training.desc}</p>
          </div>
        ))}
      </div>

      {/* ✅ Get Started Button */}
      <div className="text-center mt-12">
        <button
          onClick={() => alert("Get Started clicked!")}
          className="px-8 py-5 mt-4 bg-blue-600 text-white font-semibold text-lg rounded-full shadow-lg hover:bg-blue-700 hover:scale-105 transition-transform duration-300"
        >
          Get Started
        </button>
      </div>
    </section>
  );
}
