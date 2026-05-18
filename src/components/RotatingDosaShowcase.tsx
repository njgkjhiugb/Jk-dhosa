import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import masalaDosaImg from '../assets/images/regenerated_image_1779033500403.png';
import mysoreMasalaImg from '../assets/images/regenerated_image_1779115784671.png';
import pizzaDosaImg from '../assets/images/regenerated_image_1779032659078.png';
import paneerGotalaImg from '../assets/images/regenerated_image_1779111278655.png';
import newJiniRollImg from '../assets/images/regenerated_image_1779110616407.png';

const showcaseItems = [
  { id: 1, name: 'Jini Roll', image: newJiniRollImg, color: '#ff4d00' },
  { id: 2, name: 'Mysore Dosa', image: mysoreMasalaImg, color: '#ff0033' },
  { id: 3, name: 'Cheese Gotado', image: paneerGotalaImg, color: '#ffbb00' },
  { id: 4, name: 'Paneer Surma', image: pizzaDosaImg, color: '#00cc66' },
];

export default function RotatingDosaShowcase() {
  const [rotation, setRotation] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);

  const rotate = (direction: 'next' | 'prev') => {
    const step = 360 / showcaseItems.length;
    if (direction === 'next') {
      setRotation(prev => prev - step);
      setActiveIndex(prev => (prev + 1) % showcaseItems.length);
    } else {
      setRotation(prev => prev + step);
      setActiveIndex(prev => (prev - 1 + showcaseItems.length) % showcaseItems.length);
    }
  };

  useEffect(() => {
    const interval = setInterval(() => rotate('next'), 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full max-w-5xl mx-auto h-[500px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Glow */}
      <div 
        className="absolute w-[300px] md:w-[500px] h-[300px] md:h-[500px] blur-[100px] opacity-20 rounded-full transition-colors duration-1000"
        style={{ backgroundColor: showcaseItems[activeIndex].color }}
      />

      {/* Rotating Ring */}
      <div className="relative w-[300px] md:w-[600px] h-[300px] md:h-[600px] flex items-center justify-center">
        <motion.div
          animate={{ rotate: rotation }}
          transition={{ type: "spring", stiffness: 50, damping: 20 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          {showcaseItems.map((item, index) => {
            const angle = (index * 360) / showcaseItems.length;
            const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 140 : 280;
            const x = Math.cos((angle * Math.PI) / 180) * radius;
            const y = Math.sin((angle * Math.PI) / 180) * radius;

            return (
              <motion.div
                key={item.id}
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: `translate(-50%, -50%) rotate(${-rotation}deg)`,
                }}
                className={`absolute w-32 md:w-56 h-32 md:h-56 rounded-full p-1 border-2 transition-all duration-500 ${
                  index === activeIndex ? 'border-brand scale-125 z-20 neon-glow' : 'border-white/10 opacity-40 grayscale scale-90'
                }`}
              >
                <div className="w-full h-full rounded-full overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Center Text Info */}
        <div className="relative z-30 text-center px-6">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="space-y-4"
          >
            <h3 className="text-3xl md:text-6xl font-black uppercase tracking-tighter leading-tight">
              {showcaseItems[activeIndex].name.split(' ').map((word, i, arr) => (
                <span key={i} className={i === arr.length - 1 ? 'text-brand' : ''}>
                  {word}{' '}
                </span>
              ))}
            </h3>
            <p className="max-w-xs mx-auto text-gray-500 text-sm md:text-base leading-relaxed">
              Masterfully prepared with premium Amul butter and our secret spice blend.
            </p>
          </motion.div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-8 z-40">
        <button 
          onClick={() => rotate('prev')}
          className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand hover:border-brand transition-all group"
        >
          <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
        </button>
        <button 
          onClick={() => rotate('next')}
          className="w-12 h-12 md:w-16 md:h-16 rounded-full border border-white/10 flex items-center justify-center hover:bg-brand hover:border-brand transition-all group"
        >
          <ChevronRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
