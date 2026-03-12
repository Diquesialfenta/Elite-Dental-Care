import React from 'react';
import { 
  Baby, 
  Activity, 
  Stethoscope, 
  Layers, 
  Crown, 
  Pocket, 
  Syringe, 
  Sparkles, 
  Zap, 
  Anchor, 
  Maximize, 
  UserRound 
} from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const services = [
  { name: 'Odontopediatría', icon: Baby },
  { name: 'Rehabilitación Oral', icon: Activity },
  { name: 'Cirugías', icon: Stethoscope },
  { name: 'Periodoncia', icon: Layers },
  { name: 'Coronas Estéticas', icon: Crown },
  { name: 'Prótesis Dental', icon: Pocket },
  { name: 'Endodoncia', icon: Syringe },
  { name: 'Carillas Estéticas', icon: Sparkles },
  { name: 'Blanqueamiento Láser', icon: Zap },
  { name: 'Implantes Estéticos', icon: Anchor },
  { name: 'Ortodoncia Acelerada', icon: Maximize },
  { name: 'DTM', icon: UserRound },
];

const ServicesSection: React.FC = () => {
  const revealRef = useReveal();

  return (
    <section ref={revealRef} className="py-24 bg-gradient-to-b from-[#1a1a1a] to-[#0f0f0f] relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] -z-0 animate-pulse"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#D4AF37]/4 rounded-full blur-[150px] -z-0 animate-pulse delay-500"></div>

      <div className="container mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Side: Image */}
          <div className="w-full lg:w-[40%] reveal-left">
            <div className="relative rounded-[2rem] overflow-hidden shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&q=80&w=800" 
                alt="Atención Médica Dental" 
                className="w-full h-auto object-cover aspect-[3/4] transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a3a]/20 to-transparent"></div>
            </div>
          </div>

          {/* Right Side: Header and Grid */}
          <div className="w-full lg:w-[60%] flex flex-col">
            <div className="mb-12 reveal">
              <h4 className="text-[#D4AF37] font-bold text-xs tracking-[0.3em] uppercase mb-4">
                NUESTROS SERVICIOS
              </h4>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight max-w-xl">
                Disfruta de una excelente atención Médica Dental.
              </h2>
            </div>

            {/* Services Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {services.map((service, index) => (
                <div 
                  key={index}
                  style={{ transitionDelay: `${index * 50}ms` }}
                  className="reveal bg-white p-6 rounded-xl shadow-[0_10px_30px_-10px_rgba(212,175,55,0.1)] flex flex-col items-center text-center group hover:shadow-xl hover-lift transition-all duration-300 border border-transparent hover:border-[#D4AF37]/20"
                >
                  <div className="mb-4 text-[#D4AF37] group-hover:scale-110 transition-transform">
                    <service.icon size={44} strokeWidth={1} />
                  </div>
                  <span className="text-[#1a1a1a] font-bold text-[11px] md:text-[13px] leading-tight">
                    {service.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
