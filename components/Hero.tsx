import React from 'react';
import { Sparkles, ShieldCheck, Award, ArrowRight, CircleDot } from 'lucide-react';
import { WSP_LINK } from '../constants';
import InfoCards from './InfoCards';
import { useReveal } from '../hooks/useReveal';

const Hero: React.FC = () => {
  const revealRef = useReveal();

  return (
    <section ref={revealRef} className="relative w-full bg-gradient-to-b from-[#1a1a1a] to-[#2a2a2a] overflow-hidden flex flex-col">
      {/* Background Image - Blurred */}
      <div className="absolute inset-0 -z-20">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F8afd031765ee4e50a212d05eda962349%2F4f4d106908de4e198ac07555f86ef73d?format=webp&width=800&height=1200"
          alt="Implante Dental Background"
          className="w-full h-full object-cover blur-[80px] opacity-[0.08]"
        />
      </div>

      {/* Dynamic Background Decorations - Premium Gold Accents */}
      <div className="absolute top-0 right-0 w-[55%] h-full bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] -z-10 skew-x-[-8deg] translate-x-1/4"></div>

      {/* Floating Aesthetic Elements - Refined Dots & Lines */}
      <div className="absolute top-20 left-[5%] opacity-[0.05] animate-pulse pointer-events-none">
        <div className="grid grid-cols-6 gap-4">
          {[...Array(36)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-[#D4AF37] rounded-full"></div>
          ))}
        </div>
      </div>

      {/* Decorative Gradient Glows */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#D4AF37]/8 rounded-full blur-[120px] -z-10 animate-pulse"></div>

      {/* Additional Gold Glow */}
      <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-[#D4AF37]/5 rounded-full blur-[100px] -z-10 animate-pulse delay-1000"></div>

      {/* Decorative Top Line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>

      <div className="absolute bottom-40 right-[10%] opacity-10 transition-all duration-1000 hidden lg:block">
         <CircleDot size={200} className="text-[#D4AF37] animate-[spin_20s_linear_infinite]" strokeWidth={0.5} />
      </div>

      {/* Top Hero Content */}
      <div className="container mx-auto px-6 md:px-12 lg:px-20 flex flex-col md:flex-row items-center pt-20 pb-24 md:pb-32 lg:pb-56 relative">
        
        {/* Left Side: Model Image & Decorations - SIGNIFICANTLY LARGER & MORE AESTHETIC */}
        <div className="w-full md:w-[48%] flex justify-center md:justify-start items-center order-2 md:order-1 relative reveal-zoom">
          <div className="relative w-full max-w-[640px] group">
            {/* Elegant Floating Frame Accent */}
            <div className="absolute -inset-6 border-[2px] border-[#D4AF37]/50 rounded-[2.5rem] -z-10 translate-x-4 translate-y-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-1000"></div>
            
            {/* The Image - Premium Presentation */}
            <div className="relative z-10 rounded-[2rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(26,26,58,0.25)] bg-white border-4 border-white">
              <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=1400" 
                alt="Excelencia Dental El Solar" 
                className="w-full h-auto object-cover block transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a3a]/30 via-transparent to-transparent opacity-60"></div>
            </div>

            {/* Glassmorphic "Experience" Badge - Refined Aesthetic */}
            <div className="absolute -bottom-10 -right-6 lg:-right-12 backdrop-blur-xl bg-[#1a1a1a]/90 p-8 rounded-3xl shadow-[0_30px_60px_rgba(212,175,55,0.2)] border border-[#D4AF37]/50 z-20 flex items-center gap-5 animate-float">
              <div className="bg-[#D4AF37] p-4 rounded-2xl text-[#1a1a1a] shadow-lg shadow-[#D4AF37]/40">
                <Award size={32} />
              </div>
              <div>
                <div className="text-2xl font-black text-[#D4AF37] leading-none mb-1">+11 Años</div>
                <div className="text-[10px] font-black text-[#D4AF37] uppercase tracking-[0.2em]">Trayectoria</div>
              </div>
            </div>

            {/* Aesthetic Tech Icon */}
            <div className="absolute -top-12 -left-12 text-[#00B5B5]/5 rotate-12 pointer-events-none">
               <ShieldCheck size={180} strokeWidth={0.5} />
            </div>
          </div>
        </div>

        {/* Right Side: Text & Headline - Spacing Refined */}
        <div className="w-full md:w-[52%] flex flex-col items-start text-left mb-20 md:mb-0 md:pl-16 lg:pl-24 z-10 order-1 md:order-2 relative">
          {/* Decorative Element Top Right */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#D4AF37]/5 rounded-full blur-3xl -z-10 hidden lg:block"></div>
          <div className="reveal-left">
            <div className="flex items-center gap-4 mb-10 group cursor-default">
              <span className="flex h-3 w-3 rounded-full bg-[#D4AF37] relative">
                <span className="absolute inset-0 rounded-full bg-[#D4AF37] animate-ping opacity-75"></span>
              </span>
              <h4 className="text-[#D4AF37] font-black text-[10px] md:text-[12px] tracking-[0.5em] uppercase border-b border-[#D4AF37]/20 pb-1">
                EXCELENCIA QUE TRANSFORMA SONRISAS
              </h4>
            </div>

            <h1 className="text-6xl md:text-7xl lg:text-[100px] font-black text-white leading-[1] mb-12 tracking-tighter max-w-4xl">
              <span className="block">Elite</span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D4AF37] via-[#C9A961] to-[#D4AF37] animate-gradient block">
                Dental Care
              </span>
            </h1>
          </div>
          
          <div className="max-w-xl space-y-8 mb-14 reveal-left delay-100">
            <p className="text-gray-300 font-bold text-base md:text-lg leading-relaxed tracking-wide uppercase opacity-90 border-l-[3px] border-[#D4AF37] pl-8">
              Líderes en diseño de sonrisa y salud integral. <br className="hidden lg:block"/>
              Utilizamos tecnología de punta para resultados naturales.
            </p>
            <div className="flex flex-wrap gap-5">
              {['Bio-Seguridad', 'Alta Estética', 'Tecnología Láser'].map((tag) => (
                <div key={tag} className="flex items-center gap-2 group">
                  <div className="w-2 h-2 rounded-full bg-[#D4AF37] group-hover:scale-150 transition-transform"></div>
                  <span className="text-[11px] font-black text-[#D4AF37] tracking-widest uppercase">{tag}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="flex items-center reveal-left delay-200">
            <a
              href={WSP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="relative overflow-hidden bg-[#D4AF37] text-[#1a1a1a] px-12 py-6 rounded-2xl font-black text-[12px] tracking-[0.3em] uppercase hover:bg-[#C9A961] transition-all flex items-center gap-5 shadow-[0_25px_50px_-12px_rgba(212,175,55,0.4)] hover:shadow-[#D4AF37]/40 group"
            >
              <span className="relative z-10">AGENDAR MI CITA</span>
              <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-3" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </a>
          </div>
        </div>
      </div>

      {/* Info Cards Integrated - Overlap Refined */}
      <div className="w-full relative z-30 md:-mt-20 lg:-mt-28 reveal">
        <div className="container mx-auto px-0 md:px-12 lg:px-20">
          <InfoCards />
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); }
          50% { transform: translateY(-15px) translateX(5px); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-gradient {
          background-size: 200% auto;
          animation: textGradient 5s linear infinite;
        }
        @keyframes textGradient {
          to { background-position: 200% center; }
        }
      `}} />
    </section>
  );
};

export default Hero;
