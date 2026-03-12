import React from 'react';
import { Phone, ShieldCheck, Clock } from 'lucide-react';
import { SCHEDULE, WSP_LINK } from '../constants';

const InfoCards: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 w-full shadow-2xl relative">
      {/* Decorative line top */}
      <div className="absolute -top-1 left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-white to-transparent"></div>

      {/* Card 1: Contact */}
      <div className="bg-gradient-to-b from-[#D4AF37] to-[#C9A961] p-10 lg:p-16 text-[#1a1a1a] flex flex-col items-start gap-3 h-full group hover:from-[#C9A961] hover:to-[#B8944A] transition-all duration-500 border-r border-white/10">
        <div className="mb-6 bg-white/10 p-4 rounded-full group-hover:scale-110 transition-transform duration-500">
          <Phone size={36} strokeWidth={1} />
        </div>
        <h3 className="text-xl md:text-2xl font-black tracking-tight mb-2">Contáctanos</h3>
        <p className="text-[11px] font-bold uppercase tracking-[0.1em] opacity-80 leading-loose mb-8 max-w-[260px]">
          Te atenderemos con la calidad, rapidez y la eficiencia que nos caracteriza.
        </p>
        <a
          href={WSP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-[#1a1a1a]/60 px-8 py-3 text-[9px] font-black uppercase tracking-[0.3em] hover:bg-[#1a1a1a] hover:text-[#D4AF37] transition-all hover:border-[#1a1a1a]"
        >
          CONTACTAR
        </a>
      </div>

      {/* Card 2: Appointments */}
      <div className="bg-gradient-to-b from-[#C9A961] to-[#B8944A] p-10 lg:p-16 text-[#1a1a1a] flex flex-col items-start gap-3 h-full group hover:from-[#B8944A] hover:to-[#A67D3A] transition-all duration-500 border-r border-white/10">
        <div className="mb-6 bg-white/10 p-4 rounded-full group-hover:scale-110 transition-transform duration-500">
          <ShieldCheck size={36} strokeWidth={1} />
        </div>
        <h3 className="text-xl md:text-2xl font-black tracking-tight mb-2">Separa tu Cita</h3>
        <p className="text-[11px] font-bold uppercase tracking-[0.1em] opacity-80 leading-loose mb-8 max-w-[260px]">
          Sistema de citas médicas en línea disponible 24/7, reserva tu cita con tiempo.
        </p>
        <a
          href={WSP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-[#1a1a1a]/60 px-8 py-3 text-[9px] font-black uppercase tracking-[0.3em] hover:bg-[#1a1a1a] hover:text-[#C9A961] transition-all hover:border-[#1a1a1a]"
        >
          SEPARAR CITA
        </a>
      </div>

      {/* Card 3: Opening Hours */}
      <div className="bg-gradient-to-b from-[#B8944A] to-[#A67D3A] p-10 lg:p-16 text-white flex flex-col items-start gap-3 h-full group hover:from-[#A67D3A] hover:to-[#956430] transition-all duration-500">
        <div className="mb-6 bg-white/10 p-4 rounded-full group-hover:scale-110 transition-transform duration-500">
          <Clock size={36} strokeWidth={1} />
        </div>
        <h3 className="text-xl md:text-2xl font-black tracking-tight mb-6">Horario de Apertura</h3>
        <div className="w-full space-y-4">
          {SCHEDULE.map((item) => (
            <div key={item.day} className="flex justify-between items-center text-[10px] font-black border-b border-white/5 pb-3 group/row">
              <span className="opacity-60 uppercase tracking-[0.2em] group-hover/row:opacity-100 transition-opacity">{item.day}</span>
              <span className="tracking-widest">{item.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default InfoCards;
