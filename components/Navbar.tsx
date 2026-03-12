import React from 'react';
import { Search } from 'lucide-react';
import { NAV_ITEMS, WSP_LINK } from '../constants';

const Navbar: React.FC = () => {
  return (
    <nav className="w-full bg-gradient-to-r from-[#1a1a1a] via-[#1a1a1a] to-[#2a2a2a] py-4 px-6 md:px-12 lg:px-20 flex items-center justify-between sticky top-0 z-50 border-b border-[#D4AF37]/30 shadow-lg shadow-[#D4AF37]/10">
      {/* Decorative line top */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent"></div>
      {/* Logo Group */}
      <div className="flex items-center gap-3">
        <img
          src="https://cdn.builder.io/api/v1/image/assets%2F8afd031765ee4e50a212d05eda962349%2Fb2d7de3836244bf6b58862677049dd6a?format=webp&width=800&height=1200"
          alt="Elite Dental Care Logo"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div className="flex flex-col leading-none">
          <span className="text-2xl font-black text-white tracking-tighter">
            Elite Dental
          </span>
          <span className="text-[10px] font-bold text-[#D4AF37] tracking-[0.15em] uppercase mt-1">
            CARE
          </span>
        </div>
      </div>

      {/* Nav Actions */}
      <div className="hidden lg:flex items-center gap-8">
        <div className="flex items-center gap-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-[13px] font-bold transition-colors ${item.label === 'Inicio' ? 'text-[#D4AF37]' : 'text-gray-400 hover:text-[#D4AF37]'}`}
            >
              {item.label}
            </a>
          ))}
          <button className="text-gray-400 hover:text-[#D4AF37] transition-colors">
            <Search size={18} />
          </button>
        </div>
        <a
          href={WSP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="border-2 border-[#D4AF37] text-[#D4AF37] px-5 py-2 rounded-md font-bold text-[10px] hover:bg-[#D4AF37] hover:text-[#1a1a1a] transition-all uppercase tracking-widest"
        >
          Citas Online
        </a>
      </div>

      {/* Mobile Toggle */}
      <div className="lg:hidden">
         <button className="p-2 text-gray-400">
           <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
           </svg>
         </button>
      </div>
    </nav>
  );
};

export default Navbar;
