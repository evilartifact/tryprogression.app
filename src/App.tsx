import React from 'react';
import { Code2, Smartphone, Rocket, ChevronRight } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-200 to-purple-100">
      {/* Navigation */}
      <nav className="bg-transparent py-6">
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Code2 className="w-8 h-8 text-black" />
            <span className="text-2xl font-bold text-black">Progression</span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a href="#services" className="text-gray-600 hover:text-black transition">Services</a>
            <a href="#about" className="text-gray-600 hover:text-black transition">About</a>
            <a href="#contact" className="text-gray-600 hover:text-black transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-black mb-6">
              Building Tomorrow's Apps Today
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              We specialize in creating innovative 
              and scalable applications that drive business growth.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition"
            >
              Get Started
              <ChevronRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white/50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-black text-center mb-16">Our Services</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Smartphone className="w-12 h-12 text-black mb-4" />
              <h3 className="text-xl font-semibold text-black mb-4">Mobile Development</h3>
              <p className="text-gray-600">
                Native and cross-platform mobile applications built for performance and user experience.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Code2 className="w-12 h-12 text-black mb-4" />
              <h3 className="text-xl font-semibold text-black mb-4">Web Applications</h3>
              <p className="text-gray-600">
                Modern web applications using cutting-edge technologies and frameworks.
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <Rocket className="w-12 h-12 text-black mb-4" />
              <h3 className="text-xl font-semibold text-black mb-4">Custom Solutions</h3>
              <p className="text-gray-600">
                Tailored software solutions designed to meet your specific business needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      {/* Our Apps Section */}
      <section className="py-20 bg-white/50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-black text-center mb-16">Our Apps</h2>
          <div className="flex justify-center">
            <a 
              href="https://goalsai.tryprogression.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full max-w-[300px] transition-transform hover:scale-105"
            >
              <img
                src="/goalsai-logo.png"
                alt="GoalsAI"
                className="w-full h-auto rounded-lg shadow-lg mb-4"
              />
              <h3 className="text-xl font-semibold text-black text-center">GoalsAI</h3>
              <p className="text-gray-600 text-center">Track habits & goals</p>
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-black mb-6">About Us</h2>
            <p className="text-gray-600 mb-6">
              At Progression LLC, we're passionate about creating innovative digital solutions that help 
              businesses thrive in the modern world. Our team of experienced developers and designers 
              works tirelessly to deliver high-quality applications that exceed expectations.
            </p>
            <img
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1200"
              alt="Team collaboration"
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white/50">
        <div className="container mx-auto px-6">
          <div className="max-w-xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-black mb-6">Questions? Get In Touch</h2>
            <a
              href="mailto:merchzdeals@gmail.com"
              className="inline-block px-8 py-4 bg-black text-white rounded-lg hover:bg-gray-800 transition mb-8"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-gray-200">
        <div className="container mx-auto px-6">
          <div className="text-center text-gray-600">
            <p>© {new Date().getFullYear()} MerchzDeals LLC dba Progression LLC. All rights reserved. | Raleigh, NC 27603</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;