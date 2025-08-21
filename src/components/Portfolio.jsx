export default function Portfolio() {
  const projects = [
    {
      title: "Enterprise Web Solutions",
      desc: "We build scalable and secure enterprise-grade web applications tailored to your business needs. From ERP systems to custom CRM solutions, we focus on speed, security, and seamless user experience.",
      img: "https://source.unsplash.com/600x400/?technology,web",
      link: "#",
    },
    {
      title: "Mobile Application Development",
      desc: "Our team creates cross-platform mobile apps with modern UI/UX, ensuring performance and usability. From fintech to healthcare, we bring your ideas to life on iOS and Android.",
      img: "https://source.unsplash.com/600x400/?mobile,development",
      link: "#",
    },
    {
      title: "UI/UX & Creative Design",
      desc: "We craft engaging, human-centric designs that enhance user experience. Our UI/UX experts design interfaces that are both visually stunning and intuitively functional.",
      img: "https://source.unsplash.com/600x400/?ui,design",
      link: "#",
    },
    {
      title: "Cloud & DevOps Services",
      desc: "Mechanisam Infotech empowers businesses with cloud-native applications and DevOps solutions. We optimize deployments, improve scalability, and automate workflows.",
      img: "https://source.unsplash.com/600x400/?cloud,server",
      link: "#",
    },
    {
      title: "Digital Marketing & SEO",
      desc: "Boost your brand presence with our data-driven marketing strategies. We provide SEO, social media campaigns, and content marketing to increase your digital reach.",
      img: "https://source.unsplash.com/600x400/?marketing,digital",
      link: "#",
    },
    {
      title: "AI & Machine Learning Solutions",
      desc: "We harness the power of Artificial Intelligence to build predictive models, recommendation systems, and smart automation tailored to your industry.",
      img: "https://source.unsplash.com/600x400/?ai,machinelearning",
      link: "#",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Company Intro */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 drop-shadow-lg">
            Code Mechanisam Infotech
          </h2>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            At <span className="font-semibold text-white"> Code Mechanisam Infotech</span>, 
            we are passionate about transforming businesses through technology. 
            Our portfolio highlights innovative projects that combine creativity, 
            cutting-edge development, and impactful results. Each solution is 
            crafted with dedication to help clients achieve success in the digital world.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((proj, index) => (
            <div
              key={index}
              className="bg-[#1e293b] rounded-2xl shadow-lg overflow-hidden hover:scale-105 transform transition duration-500"
            >
              <img
                src={proj.img}
                alt={proj.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-2xl font-bold mb-2">{proj.title}</h3>
                <p className="text-gray-300 text-sm mb-4">{proj.desc}</p>
                <a
                  href={proj.link}
                  className="inline-block px-4 py-2 bg-gradient-to-r from-pink-500 via-purple-500 to-sky-400 text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition"
                >
                  View Project
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Closing Statement */}
        <div className="text-center mt-20">
          <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-purple-500 to-pink-500">
            Building the Future with Technology
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto">
            Mechanisam Infotech continues to deliver cutting-edge solutions for 
            global clients. From startups to enterprises, we bring ideas to life 
            with innovation, agility, and passion for excellence.
          </p>
          <a
            href="https://www.mechanisaminfotech.com"
            target="_blank"
            className="mt-6 inline-block px-6 py-3 bg-gradient-to-r from-sky-500 to-purple-600 text-white font-semibold rounded-lg shadow-md hover:opacity-90 transition"
          >
            Visit Our Website
          </a>
        </div>
      </div>
    </section>
  );
}
