export default function AKEnterprisesLandingPage() {
  const services = [
    {
      title: "Construction Services",
      description:
        "High-quality residential and commercial construction solutions with modern infrastructure and trusted workmanship.",
      image:
        "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Interior Design",
      description:
        "Creative and elegant interior design solutions for homes, offices, and commercial spaces.",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
    },
    {
      title: "Project Management",
      description:
        "Efficient project planning, execution, and management to ensure timely delivery and customer satisfaction.",
      image:
        "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  const gallery = [
    "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=1200&auto=format&fit=crop",
  ];

  return (
    <div className="bg-slate-950 text-white min-h-screen font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-slate-950/80 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-3xl font-bold tracking-wide text-cyan-400">
            AK Enterprises
          </h1>

          <nav className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            <a href="#home" className="hover:text-cyan-400 transition">
              Home
            </a>
            <a href="#services" className="hover:text-cyan-400 transition">
              Services
            </a>
            <a href="#gallery" className="hover:text-cyan-400 transition">
              Gallery
            </a>
            <a href="#contact" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative h-[90vh] flex items-center justify-center overflow-hidden"
      >
        <img
          src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1600&auto=format&fit=crop"
          alt="Hero"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h2 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
            Building Trust,
            <span className="text-cyan-400"> Creating Excellence</span>
          </h2>

          <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
            AK Enterprises delivers premium construction, interior, and project
            management services with innovation, quality, and customer
            satisfaction at the core.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-cyan-500 hover:bg-cyan-400 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg shadow-cyan-500/30">
              Explore Services
            </button>

            <button  className="border border-cyan-400 hover:bg-cyan-500/20 transition px-8 py-4 rounded-2xl text-lg font-semibold">
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h3 className="text-4xl font-bold mb-6 text-cyan-400">
            About AK Enterprises
          </h3>

          <p className="text-slate-300 text-lg leading-relaxed mb-6">
            AK Enterprises is committed to delivering reliable and innovative
            solutions in construction and infrastructure development. With years
            of experience and a customer-first approach, we transform ideas into
            modern and functional spaces.
          </p>

          <p className="text-slate-400 leading-relaxed">
            Our mission is to provide durable, sustainable, and visually
            impressive projects while maintaining transparency and trust with
            every client.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl shadow-2xl shadow-cyan-500/20">
          <img
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop"
            alt="About"
            className="w-full h-full object-cover hover:scale-105 transition duration-500"
          />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-slate-900 py-24 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h3 className="text-5xl font-bold text-cyan-400 mb-4">
            Our Services
          </h3>

          <p className="text-slate-400 max-w-2xl mx-auto mb-14 text-lg">
            We provide complete business and infrastructure solutions tailored
            to modern needs.
          </p>

          <div className="grid md:grid-cols-3 gap-10">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="h-56 w-full object-cover"
                />

                <div className="p-8 text-left">
                  <h4 className="text-2xl font-bold mb-4 text-cyan-300">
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

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ["120+", "Projects Completed"],
            ["50+", "Expert Workers"],
            ["15+", "Years Experience"],
            ["100%", "Client Satisfaction"],
          ].map(([number, label], index) => (
            <div
              key={index}
              className="bg-slate-900 rounded-3xl p-8 border border-slate-800"
            >
              <h4 className="text-4xl font-extrabold text-cyan-400 mb-3">
                {number}
              </h4>
              <p className="text-slate-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="bg-slate-900 py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h3 className="text-5xl font-bold text-cyan-400 mb-4">
              Project Gallery
            </h3>
            <p className="text-slate-400 text-lg">
              A glimpse into our latest and finest projects.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {gallery.map((img, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-3xl shadow-lg"
              >
                <img
                  src={img}
                  alt="Gallery"
                  className="h-80 w-full object-cover hover:scale-110 transition duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-start">
          <div>
            <h3 className="text-5xl font-bold text-cyan-400 mb-6">
              Contact Us
            </h3>

            <p className="text-slate-400 text-lg leading-relaxed mb-10">
              Reach out to AK Enterprises for project inquiries, collaborations,
              or consultations.
            </p>

            <div className="space-y-6 text-slate-300 text-lg">
              <div>
                <span className="font-semibold text-cyan-300">Phone:</span>
                <p>+91 93243 45671</p>
              </div>

              <div>
                <span className="font-semibold text-cyan-300">Email:</span>
                <p>akenterprise00@gmail.com</p>
              </div>

              <div>
                <span className="font-semibold text-cyan-300">Address:</span>
                <p>Ibd hallmark city kolar , Madhya Pradesh, India</p>
              </div>
            </div>

            <form className="mt-10 space-y-5">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <textarea
                rows="5"
                placeholder="Your Message"
                className="w-full bg-slate-900 border border-slate-700 rounded-2xl px-5 py-4 outline-none focus:border-cyan-400"
              />

              <button className="bg-cyan-500 hover:bg-cyan-400 transition px-8 py-4 rounded-2xl text-lg font-semibold shadow-lg shadow-cyan-500/30">
                Send Message
              </button>
            </form>
          </div>

          {/* Map */}
          <div className="rounded-3xl overflow-hidden border border-slate-800 shadow-2xl shadow-cyan-500/10 min-h-[500px]">
            <iframe
              title="map"
              src="https://www.google.com/maps?q=IBD+Hallmark+City+Kolar+Road+Bhopal+Madhya+Pradesh+India&output=embed"
              width="100%"
              height="100%"
              className="min-h-[500px]"
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
        © 2026 AK Enterprises. All rights reserved.
      </footer>
    </div>
  );
}
