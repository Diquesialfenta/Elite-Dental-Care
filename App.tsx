import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f5f5f5] flex flex-col selection:bg-[#D4AF37] selection:text-[#1a1a1a] overflow-x-hidden" style={{ zoom: '125%' }}>
      {/* Top Header */}
      <Navbar />

      <main className="flex-grow">
        {/* Section 1: Hero and InfoCards */}
        <section id="inicio">
          <Hero />
        </section>

        {/* Section 2: Quiénes Somos */}
        <section id="nosotros">
          <AboutSection />
        </section>

        {/* Section 3: Nuestros Servicios */}
        <section id="especialidades">
          <ServicesSection />
        </section>

        {/* Section 4: Stats & Simple Process Flow */}
        <section id="tratamientos">
          <ProcessSection />
        </section>

        {/* Final CTA / Transitional Section */}
        <section id="contactanos" className="py-32 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] flex flex-col items-center text-center px-6 relative overflow-hidden border-t border-[#D4AF37]/30">
           {/* Decorative top line */}
           <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

           {/* Decorative glows */}
           <div className="absolute top-1/2 left-1/4 w-[600px] h-[600px] bg-[#D4AF37]/6 rounded-full blur-[150px] -z-0 animate-pulse"></div>
           <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-[#D4AF37]/4 rounded-full blur-[120px] -z-0 animate-pulse delay-700"></div>

           <div className="max-w-4xl mx-auto relative z-10">
             <div className="w-16 h-[3px] bg-[#D4AF37] mx-auto mb-10"></div>
             <h2 className="text-4xl md:text-5xl font-black text-white mb-8 tracking-tighter">
               Diseño de Sonrisa & Salud Integral
             </h2>
             <p className="text-gray-300 text-sm md:text-base leading-loose font-bold tracking-wide max-w-2xl mx-auto uppercase">
               En Elite Dental Care, fusionamos el arte de la estética con el rigor de la salud bucal para entregarte resultados que superan tus expectativas.
             </p>
           </div>
           {/* Abstract shape */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border-2 border-dashed border-[#D4AF37]/30 rounded-full -z-5 opacity-60 animate-[spin_30s_linear_infinite]"></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-dashed border-[#D4AF37]/20 rounded-full -z-5 opacity-40 animate-[spin_40s_linear_infinite_reverse]"></div>
        </section>
      </main>

      {/* Modern Detailed Footer */}
      <Footer />

      {/* Floating Buttons */}
      <WhatsAppFloat />
    </div>
  );
};

export default App;
