import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Instagram, Phone, ArrowRight } from 'lucide-react';
import { APP_CONFIG } from '../../constants';
import logoImg from '../../assets/images/regenerated_image_1779032444340.png';

const navItems = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'About', path: '/about' },
  { name: 'Reviews', path: '/reviews' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#130202] py-3 shadow-[0_0_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 pl-[17px] flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className={`absolute inset-0 bg-brand/10 blur-xl rounded-full transition-opacity duration-500 ${scrolled ? 'opacity-40' : 'opacity-0'}`} />
            <img 
              src={logoImg} 
              alt="JK Logo" 
              className={`relative transition-all duration-500 hover:scale-110 object-contain drop-shadow-[0_0_15px_rgba(255,51,0,0.2)] ${scrolled ? 'w-16 h-16' : 'w-[80px] h-[80px]'}`}
              onError={(e) => {
                e.currentTarget.src = 'https://placehold.co/100x100/black/white?text=JK';
              }}
            />
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className={`hidden md:flex items-center gap-8 px-8 py-3 rounded-full transition-all duration-500 glass-dark border border-white/5 shadow-2xl`}>
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative text-[10px] font-bold tracking-[0.3em] uppercase transition-all duration-300 hover:text-brand ${
                location.pathname === item.path ? 'text-brand' : 'text-gray-300'
              }`}
            >
              {item.name}
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-[2px] bg-brand shadow-[0_0_10px_rgb(255,51,0)]"
                />
              )}
            </Link>
          ))}
          
          <div className={`w-[1px] h-4 mx-2 transition-colors bg-white/10`} />

          <a 
            href={`https://wa.me/${APP_CONFIG.whatsappNumber}?text=Hello! I would like to order or ask about your menu at JK Spicy Dosa Cafe.`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-brand text-[10px] font-bold uppercase tracking-widest hover:text-white transition-all group"
          >
            Order Now <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`md:hidden p-2 transition-colors text-white`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8"
          >
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className="text-3xl font-serif italic hover:text-brand transition-colors"
              >
                {item.name}
              </Link>
            ))}
            <div className="flex gap-6 mt-8">
              <a href={APP_CONFIG.instagram} target="_blank" rel="noopener noreferrer">
                <Instagram className="text-white hover:text-brand cursor-pointer" />
              </a>
              <a href={`https://wa.me/${APP_CONFIG.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                <Phone className="text-white hover:text-brand cursor-pointer" />
              </a>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="mt-12 w-16 h-16 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10"
            >
              <X size={32} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
