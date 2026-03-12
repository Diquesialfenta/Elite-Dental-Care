import { NavItem, ScheduleItem } from './types';

export const COLORS = {
  primary: '#D4AF37', // Gold Premium
  secondary: '#1a1a1a', // Deep Black
  accent: '#C9A961',
  card1: '#D4AF37', // Main Gold
  card2: '#C9A961', // Slightly Darker Gold
  card3: '#B8944A', // Deepest Gold
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Tratamientos', href: '#tratamientos' },
  { label: 'Contáctanos', href: '#contactanos' },
];

export const SCHEDULE: ScheduleItem[] = [
  { day: 'Lun - Vie.', time: '08:00 - 20:00' },
  { day: 'Sábados', time: '08:00 - 13:00' },
  { day: 'Domingos', time: 'Cerrado' },
];

export const CONTACT_INFO = {
  phone: '935 272 873',
  email: 'esvitcito@gmail.com',
  address1: 'JLBYR Urb. El Solar Del Bosque A-2',
  address2: 'Yanahuara Urb. Magisterial N°2, A9',
};

// WhatsApp link with the specific number 935272873
export const WSP_LINK = `https://wa.me/51935272873?text=Hola%20Elite%20Dental%20Care%2C%20me%20gustar%C3%ADa%20solicitar%20m%C3%A1s%20informaci%C3%B3n%20o%20agendar%20una%20cita.`;
