// 👇 Add imports at the top
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import { Pagination, Autoplay } from "swiper/modules";

{/* ✨ Employee Testimonials Carousel Section */}
<div className="bg-gradient-to-r from-sky-50 to-white py-20">
  <div className="max-w-5xl mx-auto px-6 text-center">
    <h2 className="text-4xl font-bold text-gray-900 mb-12">
      What Our Team Says 💬
    </h2>

    <Swiper
      modules={[Pagination, Autoplay]}
      spaceBetween={30}
      slidesPerView={1}
      pagination={{ clickable: true }}
      autoplay={{ delay: 3000, disableOnInteraction: false }}
      breakpoints={{
        768: { slidesPerView: 2 }, // 2 slides for tablets+
        1024: { slidesPerView: 3 }, // 3 slides for desktop
      }}
      className="pb-12"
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
          <div className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition h-full">
            <img
              src={emp.img}
              alt={emp.name}
              className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-sky-200"
            />
            <h3 className="text-xl font-semibold text-gray-800">{emp.name}</h3>
            <p className="text-sky-600 text-sm mb-4">{emp.role}</p>
            <p className="text-gray-600 italic">“{emp.feedback}”</p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  </div>
</div>
