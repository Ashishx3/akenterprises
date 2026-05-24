import React, { useState } from "react";
import { useForm } from "react-hook-form";
import toast, {Toaster} from "react-hot-toast";
import img from "../public/images/2.jpeg"


export default function AKEnterprisesLandingPage() {
  const [theme, setTheme] = useState("gold");
 

const {
  register,
  handleSubmit,
  reset,
  formState: { errors, isSubmitting },
} = useForm();

const onSubmit = async (data) => {
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify({
        access_key: "f08e3e58-259d-40c8-b2b3-c13968603a6e",
        ...data,
      }),
    });

    const result = await response.json();

    if (result.success) {
     toast.success("Message Sent!")
      reset();
    } 
  } catch (error) {
   
  }
};

  const themes = {
    gold: {
      primary: "from-amber-400 via-orange-500 to-yellow-500",
      glow: "bg-orange-500/20",
      border: "border-orange-400/20",
      text: "text-orange-300",
      button: "from-orange-400 to-yellow-500",
      shadow: "hover:shadow-[0_0_40px_rgba(255,170,0,0.25)]",
    },

    purple: {
      primary: "from-fuchsia-500 via-purple-500 to-indigo-500",
      glow: "bg-fuchsia-500/20",
      border: "border-fuchsia-400/20",
      text: "text-fuchsia-300",
      button: "from-fuchsia-500 to-indigo-500",
      shadow: "hover:shadow-[0_0_40px_rgba(168,85,247,0.35)]",
    },
  };

  const currentTheme = themes[theme];

  const services = [
    {
      title: "Construction Services",
      description:
        "Premium residential and commercial construction with world-class infrastructure and trusted craftsmanship.",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    },

    {
      title: "Luxury Interiors",
      description:
        "Elegant interiors designed for modern homes, villas, offices, and premium commercial spaces.",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    },
   {
  title: "Networking",
  description:
    "Networking including LAN setup, Wi-Fi installation, server connectivity, CCTV integration, and secure infrastructure for homes, offices, and commercial spaces.",
  image:img
    ,
},

    {
      title: "Project Management",
      description:
        "End-to-end project execution with planning, supervision, and timely delivery.",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const videos = [
    "/videos/1.mp4",
    "/videos/2.mp4",
    "/videos/3.mp4",
    "/videos/4.mp4",
    "/videos/5.mp4",
   
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
  ];

  return (
    
    <div className="bg-[#050816] text-white min-h-screen overflow-hidden relative font-sans scroll-smooth">
       <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#111827",
            color: "#fff",
            border: "1px solid rgba(255,255,255,0.1)",
          },
        }}
      />
      {/* GLOW EFFECTS */}
      <div
        className={`absolute top-0 left-0 w-[400px] md:w-[700px] h-[400px] md:h-[700px] ${currentTheme.glow} blur-[140px] rounded-full`}
      ></div>

      <div
        className={`absolute bottom-0 right-0 w-[350px] md:w-[600px] h-[350px] md:h-[600px] ${currentTheme.glow} blur-[160px] rounded-full`}
      ></div>

      {/* NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-2xl bg-black/20 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
          <h1
            className={`text-2xl md:text-3xl font-black bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent`}
          >
            AK Enterprises
          </h1>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#home" className="hover:text-white transition">
              Home
            </a>

            <a href="#services" className="hover:text-white transition">
              Services
            </a>

            <a href="#work" className="hover:text-white transition">
              Work
            </a>

            <a href="#gallery" className="hover:text-white transition">
              Gallery
            </a>

            <a href="#contact" className="hover:text-white transition">
              Contact
            </a>
          </nav>

          {/* THEME BUTTON */}
          <button
            onClick={() =>
              setTheme(theme === "gold" ? "purple" : "gold")
            }
            className={`bg-gradient-to-r ${currentTheme.button} text-black font-bold px-4 md:px-5 py-2 rounded-full text-sm hover:scale-105 active:scale-95 transition duration-300 shadow-xl`}
          >
            {theme === "gold" ? "Purple Mode" : "Gold Mode"}
          </button>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center animate-fade justify-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />

        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-6 max-w-6xl">
          <p className={`${currentTheme.text} uppercase tracking-[5px] mb-4`}>
            Premium Construction & Interiors
          </p>

          <h2 className="text-5xl sm:text-6xl md:text-8xl font-black leading-[0.95] mb-8 tracking-tight">
            Building
            <span
              className={`block bg-gradient-to-r ${currentTheme.primary} bg-clip-text text-transparent`}
            >
              Luxury Spaces
            </span>
          </h2>

          <p className="text-lg md:text-2xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10">
            Transforming homes and commercial spaces with modern architecture,
            premium interiors, and world-class craftsmanship.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-5">
           <a href="#work">
  <button
    className={`bg-gradient-to-r ${currentTheme.button} hover:scale-105 active:scale-95 transition duration-300 px-8 py-4 rounded-2xl text-lg font-bold shadow-2xl`}
  >
    Explore Projects
  </button>
</a>

           <a href="#contact">
  <button
    className={`border ${currentTheme.border} backdrop-blur-xl bg-white/5 hover:bg-white/10 transition px-8 py-4 rounded-2xl text-lg font-semibold`}
  >
    Contact Us
  </button>
</a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section  className="animate-fade max-w-7xl mx-auto px-4 md:px-6 py-20 md:py-28 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h3
            className={`text-4xl md:text-5xl font-bold mb-8 ${currentTheme.text}`}
          >
            About AK Enterprises
          </h3>

          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            AK Enterprises delivers innovative construction and infrastructure
            solutions with unmatched quality and modern architectural excellence.
          </p>

          <p className="text-slate-400 leading-relaxed text-lg">
            We specialize in luxury interiors, commercial construction, and
            project management with complete transparency and client trust.
          </p>
        </div>

        <div
          className={`overflow-hidden rounded-[40px] border ${currentTheme.border} shadow-2xl`}
        >
          <img
            loading="lazy"
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
            alt="About"
            className="w-full h-full object-cover hover:scale-110 transition duration-700"
          />
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="py-20 animate-fade md:py-28 px-4 md:px-6 bg-black/20"
      >
        <div className="max-w-7xl mx-auto text-center">
          <h3
            className={`text-4xl md:text-5xl font-bold mb-4 ${currentTheme.text}`}
          >
            Our Services
          </h3>

          <p className="text-slate-400 max-w-2xl mx-auto mb-16 text-lg">
            Premium infrastructure and modern design solutions tailored for
            luxury living.
          </p>

         <div className="grid md:grid-cols-3 gap-6">
  {services.map((service, index) => (
    <div
      key={index}
      className={`group bg-white/[0.03] backdrop-blur-2xl border ${currentTheme.border} rounded-[24px] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.35)] hover:-translate-y-2 ${currentTheme.shadow} transition duration-500`}
    >
      <div className="overflow-hidden">
        <img
          loading="lazy"
          src={service.image}
          alt={service.title}
          className="h-52 w-full object-cover group-hover:scale-105 transition duration-700"
        />
      </div>

      <div className="p-6 text-left">
        <h4 className={`text-xl font-bold mb-3 ${currentTheme.text}`}>
          {service.title}
        </h4>

        <p className="text-slate-400 leading-relaxed">
          {service.description}
        </p>
      </div>
    </div>
  ))}
</div>
        </div>
      </section>

      {/* VIDEOS */}
      <section
        id="work"
        className="py-20 animate-fade md:py-28 px-4 md:px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3
              className={`text-4xl md:text-5xl font-bold mb-4 ${currentTheme.text}`}
            >
              Our Work Showcase
            </h3>

            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Watch our latest construction and interior projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {videos.map((video, index) => (
              <div
                key={index}
                className={`group bg-white/[0.03] backdrop-blur-2xl border ${currentTheme.border} rounded-[30px] overflow-hidden shadow-2xl hover:-translate-y-2 transition duration-500`}
              >
                <div className="relative w-full h-[240px] sm:h-[280px] md:h-[320px] bg-black overflow-hidden">
                  <video
                    autoPlay
                    muted
                    loop
                  
                    playsInline
                    preload="metadata"
                    className="w-full h-full object-contain"
                  >
                    <source src={video} type="video/mp4" />
                  </video>

                  <div
                    className={`absolute top-4 left-4 bg-gradient-to-r ${currentTheme.button} text-black px-4 py-1 rounded-full text-sm font-bold`}
                  >
                    Project Demo
                  </div>
                </div>

                <div className="p-6">
                  <h4
                    className={`text-2xl font-bold mb-3 ${currentTheme.text}`}
                  >
                    Project Showcase {index + 1}
                  </h4>

                  <p className="text-slate-400 leading-relaxed">
                    High-quality execution with luxury finishing and modern
                    architecture.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-20 md:py-24 animate-fade px-4 md:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            ["120+", "Projects"],
            ["50+", "Workers"],
            ["15+", "Years"],
            ["100%", "Satisfaction"],
          ].map(([number, label], index) => (
            <div
              key={index}
              className={`bg-white/[0.03] backdrop-blur-xl border ${currentTheme.border} rounded-[28px] p-8 text-center`}
            >
              <h4
                className={`text-4xl md:text-5xl font-black mb-3 ${currentTheme.text}`}
              >
                {number}
              </h4>

              <p className="text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* GALLERY */}
      <section
        id="gallery"
        className="py-20 md:py-28 px-4 animate-fade md:px-6 bg-black/20"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h3
              className={`text-4xl md:text-5xl font-bold mb-4 ${currentTheme.text}`}
            >
              Project Gallery
            </h3>

            <p className="text-slate-400 text-lg">
              A glimpse into our premium projects.
            </p>
          </div>

          <div className="columns-1 md:columns-2 lg:columns-4 gap-6 space-y-6">
            {gallery.map((img, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-[30px] relative group"
              >
                <img
                  loading="lazy"
                  decoding="async"
                  src={img}
                  alt="Gallery"
                  className="w-full object-cover group-hover:scale-110 transition duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition duration-500 flex items-end p-6">
                  <p className="text-lg font-semibold">
                    Luxury Project
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="py-20 md:py-28 animate-fade px-4 md:px-6"
      >
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-start">
          <div>
            <h3
              className={`text-4xl md:text-5xl font-bold mb-6 ${currentTheme.text}`}
            >
              Contact Us
            </h3>

            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Reach out for consultations, collaborations, and project
              inquiries.
            </p>

            <div className="space-y-6 text-slate-300 text-lg">
              <div>
                <span className={`font-semibold ${currentTheme.text}`}>
                  Phone:
                </span>

                <p>+91 93243 45671</p>
              </div>

              <div>
                <span className={`font-semibold ${currentTheme.text}`}>
                  Email:
                </span>

                <p>akenterprise00@gmail.com</p>
              </div>

              <div>
                <span className={`font-semibold ${currentTheme.text}`}>
                  Address:
                </span>

                <p>Ibd Hallmark City Kolar, Madhya Pradesh, India</p>
              </div>
            </div>

          <form
  onSubmit={handleSubmit(onSubmit)}
  className="mt-10 space-y-5"
>
  {/* NAME */}
  <div>
    <input
      type="text"
      placeholder="Your Name"
      {...register("name", {
        required: "Name is required",
      })}
      className={`w-full bg-white/[0.03] border ${
        errors.name
          ? "border-red-500/50"
          : currentTheme.border
      } rounded-2xl px-5 py-4 outline-none text-white`}
    />

    {errors.name && (
      <p className="text-red-400 text-sm mt-2">
        {errors.name.message}
      </p>
    )}
  </div>

  {/* EMAIL */}
  <div>
    <input
      type="email"
      placeholder="Your Email"
      {...register("email", {
        required: "Email is required",

        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Enter valid email",
        },
      })}
      className={`w-full bg-white/[0.03] border ${
        errors.email
          ? "border-red-500/50"
          : currentTheme.border
      } rounded-2xl px-5 py-4 outline-none text-white`}
    />

    {errors.email && (
      <p className="text-red-400 text-sm mt-2">
        {errors.email.message}
      </p>
    )}
  </div>

  {/* PHONE */}
  <div>
    <input
      type="tel"
      placeholder="Phone Number"
      {...register("phone", {
        required: "Phone number is required",

        minLength: {
          value: 10,
          message: "Invalid phone number",
        },
      })}
      className={`w-full bg-white/[0.03] border ${
        errors.phone
          ? "border-red-500/50"
          : currentTheme.border
      } rounded-2xl px-5 py-4 outline-none text-white`}
    />

    {errors.phone && (
      <p className="text-red-400 text-sm mt-2">
        {errors.phone.message}
      </p>
    )}
  </div>

  {/* MESSAGE */}
  <div>
    <textarea
      rows="5"
      placeholder="Your Message"
      {...register("message", {
        required: "Message is required",
      })}
      className={`w-full bg-white/[0.03] border ${
        errors.message
          ? "border-red-500/50"
          : currentTheme.border
      } rounded-2xl px-5 py-4 outline-none text-white`}
    />

    {errors.message && (
      <p className="text-red-400 text-sm mt-2">
        {errors.message.message}
      </p>
    )}
  </div>

  {/* BUTTON */}
  <button
    type="submit"
    disabled={isSubmitting}
    className={`w-full bg-gradient-to-r ${currentTheme.button} hover:scale-[1.02] active:scale-[0.98] transition px-8 py-4 rounded-2xl text-lg font-bold text-black shadow-xl disabled:opacity-60`}
  >
    {isSubmitting ? "Sending..." : "Send Message"}
  </button>
</form>
          </div>

          {/* MAP */}
          <div
            className={`rounded-[35px] overflow-hidden border ${currentTheme.border} shadow-2xl min-h-[450px]`}
          >
            <iframe
              title="map"
              src="https://www.google.com/maps?q=IBD+Hallmark+City+Kolar+Road+Bhopal+Madhya+Pradesh+India&output=embed"
              width="100%"
              height="100%"
              className="min-h-[450px]"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919324345671"
        target="_blank"
        rel="noreferrer"
        className={`fixed bottom-6 right-6 z-50 bg-gradient-to-r ${currentTheme.button} text-black p-4 rounded-full shadow-2xl hover:scale-110 transition duration-300`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="currentColor"
          viewBox="0 0 24 24"
          className="w-7 h-7"
        >
          <path d="M20.52 3.48A11.86 11.86 0 0012.06 0C5.5 0 .18 5.32.18 11.88c0 2.1.55 4.16 1.6 5.98L0 24l6.34-1.66a11.9 11.9 0 005.72 1.46h.01c6.56 0 11.88-5.32 11.88-11.88 0-3.18-1.24-6.17-3.43-8.44z" />
        </svg>
      </a>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-slate-500 text-sm">
        © 2026 AK Enterprises. All rights reserved.
      </footer>
    </div>
  );
}