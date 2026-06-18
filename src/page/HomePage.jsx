import React from "react";
import { motion } from "framer-motion";
import Navbar from "../component/Navber";
import Footer from "../component/Home/Footer";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.2 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

const features = [
  {
    title: "DONATIONS",
    desc: "Bidyanondo is always with you at any crisis in Bangladesh to help and support you.",
    icon: "🤝",
  },
  {
    title: "VOLUNTEER",
    desc: "Bidyanondo will be proud to have you as a volunteer.",
    icon: "👕",
  },
  {
    title: "SPONSORSHIP",
    desc: "Support us by your donations to create a better future.",
    icon: "🎯",
  },
];

const HomePage = () => {
  return (
    <div className="min-h-screen">
      <Navbar />

      {/* 1. HERO SECTION */}
      <section className="relative w-full md:h-[80vh] h-[45vh] overflow-hidden flex items-center justify-center">
        {/* Background Image Container with Animation */}
        <motion.div
          className="absolute inset-0 w-[200%] h-full"
          animate={{
            x: ["-50%", "0%"],
            scale: [1, 1.05, 1],
          }}
          transition={{
            repeat: Infinity,
            repeatType: "mirror",
            duration: 40,
            ease: "linear",
          }}
          style={{
            backgroundImage:
              "url('https://7vgva7cju0vcfvwf.public.blob.vercel-storage.com/IMG_5727%20%281%29.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "blur(2px)",
          }}
        />

        {/* Dark Overlay for Text Readability */}
        <div className="absolute inset-0 bg-black/40" />

        {/* Hero Content */}
        <div className="relative z-10 text-center px-6 mt-30 md:mt-30">
          <h1 className="text-2xl md:text-6xl font-black text-white mb-4">
            Together We Build Hope
          </h1>
          <p className="text-white/90 hidden md:block text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Join our mission to provide sustainable support to those in need
            across Bangladesh.
          </p>
          <button className="md:px-8 px-4 md:py-3 py-2 bg-emerald-600 text-white font-bold rounded-full hover:bg-emerald-700 transition">
            Get Involved
          </button>
        </div>
      </section>

      {/* 2. OUR MISSION */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-sm font-bold text-emerald-600 uppercase tracking-widest mb-4">
            Our Mission
          </h2>
          <p className="text-2xl md:text-3xl font-medium text-slate-800 leading-relaxed italic">
            "To bridge the gap between those who have the heart to give and
            those who have the urgent need to survive, building a transparent
            ecosystem of compassion."
          </p>
        </div>
      </section>

      {/* 3. NATIONAL IMPACT MAP & DATA */}
      <section className="py-20 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="space-y-6"
        >
          <h2 className="md:text-3xl text-2xl font-black text-slate-900">
            Coverage Across the Nation
          </h2>
          <p className="text-slate-600">
            Our operations span across all 8 divisions of Bangladesh. We utilize
            real-time data to deploy aid where it is needed most, from urban
            slums to remote rural areas.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-emerald-600 text-white rounded-2xl">
              <h4 className="text-2xl font-black">64</h4>
              <p className="text-xs opacity-80">Districts Covered</p>
            </div>
            <div className="p-4 bg-slate-900 text-white rounded-2xl">
              <h4 className="text-2xl font-black">450+</h4>
              <p className="text-xs opacity-80">Partners Joined</p>
            </div>
          </div>
        </motion.div>

        {/* Simplified Map Representation */}
        <motion.div
          initial={{ scale: 0.9 }}
          whileInView={{ scale: 1 }}
          className=" bg-emerald-100 rounded-[3rem] flex items-center justify-center border-4 border-white shadow-2xl relative overflow-hidden"
        >
          {/* You can overlay a SVG map of Bangladesh here */}
          <img
            src="https://bdopenapi.vercel.app/images/bangladesh.svg"
            alt=""
          />
        </motion.div>
      </section>

      {/* 4. KEY INITIATIVES */}
      <section className="md:py-20 px-6 max-w-7xl mx-auto mb-7 md:mb-0">
        <h2 className="md:text-3xl text-2xl font-black text-slate-900 md:mb-12 mb-6 text-center">
          Our Strategic Initiatives
        </h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          className="grid md:grid-cols-3 gap-8"
        >
          {[
            {
              title: "Smart Agro-Farm",
              desc: "IoT-powered sustainable farming for rural farmers.",
            },
            {
              title: "Digital Literacy",
              desc: "Equipping youth with MERN stack skills.",
            },
            {
              title: "Crisis Response",
              desc: "Rapid disaster relief for fire and flood victims.",
            },
          ].map((item, i) => (
            <motion.div
              variants={itemVariants}
              key={i}
              className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl mb-6" />
              <h4 className="font-bold text-xl mb-2">{item.title}</h4>
              <p className="text-slate-500 text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </section>

      <section className=" bg-white py-20 md:px-50 text-center">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-black text-violet-900 mb-2">JOIN US</h2>
          <div className="w-16 h-1 bg-slate-300 mx-auto rounded-full" />
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col items-center"
            >
              {/* Icon Box */}
              <div className="w-20 h-20 bg-violet-700 rounded-lg flex items-center justify-center text-4xl mb-6 shadow-lg shadow-violet-200">
                {item.icon}
              </div>

              {/* Text */}
              <h3 className="font-black text-slate-900 text-lg mb-4">
                {item.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed max-w-[250px] mx-auto">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default HomePage;
