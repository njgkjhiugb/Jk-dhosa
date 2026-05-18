import { motion } from 'framer-motion';
import { ChevronRight, Star, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_CONFIG } from '../constants';
import RotatingDosaShowcase from '../components/RotatingDosaShowcase';
import logoImg from '../assets/images/regenerated_image_1779035427387.png';
import amulMascot from '../assets/images/regenerated_image_1779099871448.png';
import vishakhaImg from '../assets/images/regenerated_image_1779103128807.jpg';

import heroBg from '../assets/images/regenerated_image_1779032829110.png';

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[70vh] md:min-h-screen flex flex-col items-center justify-center pt-20 px-6 overflow-hidden bg-black">
        {/* Background Image/Texture */}
        <div className="absolute inset-0 z-0">
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
            }}
            transition={{ 
              duration: 20, 
              repeat: Infinity, 
              ease: "linear" 
            }}
            className="w-full h-full"
          >
            <img 
              src={heroBg} 
              className="w-full h-full object-cover brightness-[0.5] contrast-[1.1]"
              alt="JK Spicy Dosa Cafe Ambiance"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=2400&auto=format&fit=crop';
              }}
            />
          </motion.div>
          
          {/* Enhanced Attractive Background Layers (Dark Gradient) */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/80 z-10" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,100,0,0.2),transparent_70%)] z-10" />
          
          {/* Animated Soft Mist/Steam */}
          <motion.div
            animate={{ 
              opacity: [0.05, 0.1, 0.05],
              scale: [1, 1.1, 1]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dust.png')] opacity-10 pointer-events-none z-10 mix-blend-overlay"
          />

          {/* Dynamic Fire Lighting */}
          <motion.div 
            animate={{ 
              opacity: [0.4, 0.7, 0.4],
              scale: [1, 1.1, 1],
              x: [-40, 40, -40]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-80 -left-60 w-[1400px] h-[1000px] bg-brand/20 blur-[250px] rounded-full mix-blend-plus-lighter z-10"
          />
          
          {/* Refined Particles (Embers) */}
          <div className="absolute inset-0 pointer-events-none z-20">
            {[...Array(40)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 0, 
                  y: '110%', 
                  x: `${Math.random() * 100}%` 
                }}
                animate={{ 
                  opacity: [0, 1, 0.8, 0],
                  y: ['110%', '-20%'],
                  rotate: [0, 720],
                  scale: [0.8, 1.3, 0.3]
                }}
                transition={{ 
                  duration: 4 + Math.random() * 6,
                  repeat: Infinity,
                  delay: Math.random() * 10,
                  ease: "easeOut"
                }}
                className="absolute w-[1.5px] h-[1.5px] bg-orange-400 rounded-full blur-[0.5px] shadow-[0_0_12px_#ff6600]"
              />
            ))}
          </div>

          {/* Storefront Logo Center-stage */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.1] md:opacity-[0.15] z-10">
             <img src={logoImg} className="h-[80%] object-contain blur-[10px]" alt="" />
          </div>
          
          {/* Vignette */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,rgba(0,0,0,0.7)_100%)] pointer-events-none z-20" />
        </div>
        
        <div className="text-center relative z-20 w-full max-w-7xl px-6 flex flex-col items-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-black uppercase text-white mb-6 tracking-tighter leading-tight"
          >
            Welcome to <br />
            <span className="text-brand">JK Spicy Dosa Cafe</span>
          </motion.h1>
          
          <div className="w-24 h-1 bg-brand rounded-full mb-12 shadow-[0_0_20px_rgba(255,51,0,0.8)]" />

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-wrap justify-center gap-6"
          >
            <motion.a
              href={APP_CONFIG.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-12 py-5 bg-brand text-white font-bold uppercase tracking-[0.3em] rounded-xl hover:bg-brand-light transition-all shadow-[0_0_50px_rgba(255,51,0,0.6)] flex items-center gap-3 group relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
               FIND US ON MAPS
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 flex flex-col items-center gap-2 text-white/20 uppercase tracking-[0.5em] text-[10px]"
        >
          <span>Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-brand to-transparent" />
        </motion.div>
      </section>

      {/* Rotating Showcase Section */}
      <section className="py-20 relative overflow-hidden bg-black">
        <div className="max-w-7xl mx-auto px-6 text-center mb-10">
          <span className="text-brand uppercase tracking-[0.3em] text-xs font-bold mb-3 block">Special Items</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase text-white">Fancy <span className="text-brand">Showcase</span></h2>
        </div>
        <RotatingDosaShowcase />
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 relative overflow-hidden bg-black">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[400px] bg-brand/10 -rotate-6 blur-[100px] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-7xl font-black uppercase leading-none mb-8 text-white">Ready to Taste the <span className="text-brand">Spicy Magic?</span></h2>
          <motion.a
            href={APP_CONFIG.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-12 py-6 bg-brand text-white font-bold uppercase tracking-[0.3em] text-lg rounded-full neon-glow hover:bg-brand-light transition-all inline-block"
          >
            Find Us on Maps
          </motion.a>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="pb-32 px-6 overflow-hidden bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="glass-dark p-12 md:p-24 rounded-[60px] relative">
            <Star className="text-brand absolute top-12 left-12 opacity-20" size={100} />
            <div className="max-w-2xl mx-auto text-center">
              <div className="flex justify-center gap-1 mb-8">
                {[...Array(5)].map((_, i) => <Star key={i} className="text-brand fill-brand" size={24} />)}
              </div>
              <blockquote className="text-2xl md:text-4xl mb-12 text-white leading-relaxed font-medium">
                "The Jini Dosa here is out of this world! I've never had such a rich and buttery experience. Truly the best in town."
              </blockquote>
              <div className="flex items-center justify-center gap-4">
                <div className="w-12 h-12 rounded-full border border-brand p-1 overflow-hidden">
                  <img src={vishakhaImg} alt="Vishakha Patel" className="w-full h-full object-cover rounded-full" />
                </div>
                <div className="text-left">
                  <p className="font-bold uppercase tracking-widest text-sm text-white">VISHAKHA PATEL</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
