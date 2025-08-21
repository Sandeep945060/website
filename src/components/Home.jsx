import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import AboutUs from "./AboutUs";
import IdeaTags from "./IdeaTags";
import BubbleButton from "./BubbleButton"; // 🔥 Import BubbleButton

// Images
import DigitalImg from "../assets/pexels-goumbik-574071.jpg";
import AppImg from "../assets/mobile-application-development-lifecycle-5-key-phases.jpg";
import WebImg from "../assets/images.jpeg";

export default function Home() {
  const words = ["DIGITAL MARKETING", "APP DEVELOPMENT", "WEB DEVELOPMENT"];
  const images = [DigitalImg, AppImg, WebImg];

  const [index, setIndex] = useState(0);

  // Cycle through words/images every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-full px-10 mx-auto mt-12 py-8">
      {/* Hero Section */}
      <section id="home" className="grid md:grid-cols-2 gap-12 items-center">
        {/* Left Side */}
        <div className="flex flex-col justify-center space-y-8">
          <h2 className="text-5xl md:text-6xl font-bold text-black leading-snug">
            A LEADING
            <br />
            <span className="text-sky-600 inline-block relative h-14 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.span
                  key={words[index]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                  className="absolute left-0 top-0 w-full"
                >
                  {words[index]}
                </motion.span>
              </AnimatePresence>
            </span>
            <br />
            COMPANY
          </h2>

          <p className="text-[16px] font-outfit text-gray-800 max-w-xl">
            At CodeMechanism Infotech, we are passionate about turning ideas into
            impactful digital experiences. Our team of skilled professionals
            specializes in web development, mobile app development, and digital
            marketing, offering end-to-end solutions tailored to meet your
            unique business needs.
            <br />
            <br />
            We focus on delivering high-quality, scalable, and user-friendly
            solutions that help brands stand out in the digital landscape.
            Whether you are a startup looking to establish your online presence
            or an enterprise aiming to optimize operations, we combine
            creativity, technology, and strategy to deliver measurable results.
          </p>

          {/* 🎉 Replaced old black button with BubbleButton */}
          <div className="mt-6 mb-20">
            <BubbleButton
              text="Schedule Meeting"
              onClick={() => console.log("Schedule Meeting clicked")}
            />
          </div>
        </div>

        {/* Right Side Image */}
        <div className="flex justify-center items-center">
          <div className="relative w-full max-w-md rounded-xl overflow-hidden shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.img
                key={images[index]}
                src={images[index]}
                alt="Service"
                initial={{ opacity: 0, x: 50, scale: 1.05 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="w-full h-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/20"></div>
          </div>
        </div>
      </section>

      {/* ✅ Idea Tags Section */}
      <IdeaTags />

      {/* About Us Section */}
      <AboutUs />
    </div>
  );
}
