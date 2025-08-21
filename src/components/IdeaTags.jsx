import React, { useEffect, useRef } from "react";
import gsap from "gsap";

const tags = [
  "Web Development",
  "Mobile Development",
  "Digital Marketing",
  "UI/UX Design",
  "Cloud Solutions",
  "SEO Optimization",
  "E-Commerce",
  "AI & Automation",
  "Custom Software Development",
  "DevOps & CI/CD",
  "Blockchain Development",
  "Game Development",
  "Cybersecurity Solutions",
  "AR/VR Development",
  "Data Analytics & Big Data",
  "IoT Solutions",
  "Machine Learning & Deep Learning",
  "Business Intelligence (BI)",
  "CMS Development",
  "Database Management",
  "API Development",
  "IT Consulting",
  "Product Prototyping",
  "Video & Animation",
  "Graphic Design",
  "IT Support",
  "QA & Testing",
];

export default function IdeaTags() {
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);

  useEffect(() => {
    const line1 = line1Ref.current;
    const line2 = line2Ref.current;

    // Line 1 → left to right
    gsap.to(line1, {
      xPercent: -50,
      repeat: -1,
      duration: 30,
      ease: "linear",
    });

    // Line 2 → right to left
    gsap.fromTo(
      line2,
      { xPercent: -50 },
      {
        xPercent: 0,
        repeat: -1,
        duration: 30,
        ease: "linear",
      }
    );
  }, []);

  return (
    <section className="max-w-full py-20 text-white">
      <div className="max-w-full mx-auto">
        <h2 className="text-4xl md:text-5xl font-extrabold mb-12 text-center text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 drop-shadow-lg">
          Drops of Ideas We Work On
        </h2>

        {/* Line 1 → Left to Right */}
        <div className="overflow-hidden whitespace-nowrap mb-6">
          <div ref={line1Ref} className="inline-flex gap-6 w-max">
            {[...tags, ...tags].map((tag, i) => (
              <span
                key={`l1-${i}`}
                className="px-20 py-2 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 
                text-white font-semibold shadow-xl hover:scale-110 
                hover:shadow-[0_0_20px_#38bdf8] transition-transform cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Line 2 → Right to Left */}
        <div className="overflow-hidden whitespace-nowrap">
          <div ref={line2Ref} className="inline-flex gap-6 w-max">
            {[...tags, ...tags].map((tag, i) => (
              <span
                key={`l2-${i}`}
                className="px-20 py-2 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 
                text-white font-semibold shadow-xl hover:scale-110 
                hover:shadow-[0_0_20px_#ec4899] transition-transform cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
