import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ChevronRight, Languages, Star } from 'lucide-react';

const MENU_DATA = {
  english: [
    {
      category: "Paper",
      items: [
        { name: "Sada Paper", price: 60 },
        { name: "Cheese Sada Paper", price: 120 },
        { name: "Baby Paper", price: 60 },
        { name: "Cheese Sada Paper (Extra)", price: 120 },
        { name: "Cheese Garlic Paper", price: 130 },
        { name: "Schezwan Sada Paper", price: 90 },
        { name: "Cheese Schezwan Sada", price: 130 },
        { name: "Jeera Nylon", price: 90 },
        { name: "Nylon Paper", price: 80 },
        { name: "Cheese Nylon Paper", price: 130 },
        { name: "Baby Nylon Paper", price: 80 },
        { name: "Cheese Baby Nylon", price: 130 },
        { name: "Garlic Nylon", price: 90 },
        { name: "Cheese Garlic Nylon", price: 140 },
        { name: "Chocolate Paper", price: 80 },
        { name: "Cheese Baby Paper", price: 120 },
        { name: "Schezwan Nylon", price: 100 },
        { name: "Cheese Schezwan Nylon", price: 140 },
        { name: "Cheese Chilli Garlic Nylon", price: 150 },
        { name: "Limbu Mari Nylon", price: 90 },
        { name: "Cheese Limbu Mari Nylon", price: 130 },
        { name: "Mari Nylon", price: 90 },
        { name: "Cheese Mari Nylon", price: 130 },
        { name: "Jeera Mari Nylon", price: 90 },
        { name: "Cheese Jeera Mari Nylon", price: 130 },
        { name: "Cheese Chocolate Nylon", price: 130 },
      ]
    },
    {
      category: "Gravy Item",
      items: [
        { name: "Mysore", price: 140 },
        { name: "Tawa Mysore", price: 180 },
        { name: "Cheese Mysore", price: 200 },
        { name: "Paneer Surma", price: 200 },
        { name: "Paneer Tukda Mysore", price: 200 },
        { name: "Cheese Paneer Surma", price: 250 },
        { name: "Cheese Paneer Tukda Mysore", price: 250 },
        { name: "Cheese Surma", price: 250 },
        { name: "Cheese Gotalo", price: 280 },
        { name: "Cheese Patra", price: 300 },
        { name: "JK Special Garlic Fry", price: 330 },
      ]
    },
    {
      category: "Fancy Dosa",
      items: [
        { name: "Masala Dosa", price: 100 },
        { name: "Separate Masala Dosa", price: 120 },
        { name: "Cheese Masala Dosa", price: 180 },
        { name: "Palak Dosa", price: 170 },
        { name: "Aloo Paneer Dosa", price: 170 },
        { name: "Sweet Corn Dosa", price: 170 },
        { name: "Cheese Sweet Corn Dosa", price: 200 },
        { name: "Palak Paneer Dosa", price: 190 },
        { name: "Cheese Palak Dosa", price: 200 },
        { name: "Cheese Palak Paneer", price: 220 },
        { name: "Cheese Aloo Palak", price: 200 },
        { name: "Paneer Dosa", price: 200 },
        { name: "Cheese Paneer Dosa", price: 220 },
        { name: "Jini Dosa", price: 200 },
        { name: "Mix Dosa", price: 220 },
        { name: "Pizza Dosa", price: 260 },
      ],
    },
    {
      category: "Sides & Extras",
      items: [
        { name: "Special Salad", price: 20 },
        { name: "Cold Drinks", price: 20 },
        { name: "Buttermilk", price: 20 },
        { name: "Water", price: 20 },
      ]
    }
  ],
  gujarati: [
    {
      category: "સાદા પેપર",
      items: [
        { name: "સાદા પેપર", price: 60 },
        { name: "ચીઝ સાદા પેપર", price: 120 },
        { name: "બેબી પેપર", price: 60 },
        { name: "ચીઝ બેબી પેપર", price: 120 },
        { name: "ચીઝ ગાર્લિક સાદા પેપર", price: 130 },
        { name: "સેઝવાન સાદા પેપર", price: 80 },
        { name: "ચીઝ સેઝવાન સાદા પેપર", price: 130 },
        { name: "જીરા નાયલોન", price: 80 },
        { name: "નાયલોન પેપર", price: 80 },
        { name: "ચીઝ નાયલોન પેપર", price: 130 },
        { name: "બેબી નાયલોન પેપર", price: 80 },
        { name: "ચીઝ બેબી નાયલોન", price: 130 },
        { name: "ગાર્લિક નાયલોન", price: 80 },
        { name: "ચીઝ ગાર્લિક નાયલોન", price: 140 },
        { name: "ચોકલેટ પેપર", price: 80 },
        { name: "બેબી પેપર (ચીઝ)", price: 120 },
        { name: "સેઝવાન નાયલોન", price: 100 },
        { name: "ચીઝ સેઝવાન નાયલોન", price: 140 },
        { name: "ચીઝ ચીલી ગાર્લિક નાયલોન", price: 150 },
        { name: "લીંબુ મરી નાયલોન", price: 80 },
        { name: "ચીઝ લીંબુ મરી નાયલોન", price: 130 },
        { name: "મરી નાયલોન", price: 80 },
        { name: "ચીઝ મરી નાયલોન", price: 130 },
        { name: "જીરા મરી નાયલોન", price: 80 },
        { name: "ચીઝ જીરા મરી નાયલોન", price: 130 },
        { name: "ચોકલેટ નાયલોન", price: 80 },
        { name: "ચીઝ ચોકલેટ નાયલોન", price: 130 },
        { name: "ચીઝ ચીલી નાયલોન", price: 130 },
      ],
    },
    {
      category: "ગ્રેવી આઇટમ",
      items: [
        { name: "મૈસુર", price: 140 },
        { name: "તવા મૈસુર", price: 180 },
        { name: "ચીઝ મૈસુર", price: 200 },
        { name: "પનીર સુર્મા", price: 200 },
        { name: "પનીર ટુકડા મૈસુર", price: 200 },
        { name: "ચીઝ પનીર સુર્મા", price: 250 },
        { name: "ચીઝ પનીર ટુકડા મૈસુર", price: 250 },
        { name: "ચીઝ સુર્મા", price: 250 },
        { name: "ચીઝ ગોટાળો", price: 280 },
        { name: "ચીઝ પાત્રા", price: 300 },
        { name: "JK સ્પેશિયલ લસણ ફ્રાય", price: 330 },
      ],
    },
    {
      category: "ફેન્સી ઢોસા",
      items: [
        { name: "મસાલા ઢોસા", price: 100 },
        { name: "સેપરેટ મસાલા ઢોસા", price: 120 },
        { name: "ચીઝ મસાલા ઢોસા", price: 180 },
        { name: "પાલક ઢોસા", price: 170 },
        { name: "આલુ પનીર ઢોસા", price: 170 },
        { name: "સ્વીટ કોર્ન ઢોસા", price: 170 },
        { name: "ચીઝ સ્વીટ કોર્ન ઢોસા", price: 200 },
        { name: "પાલક પનીર ઢોસા", price: 190 },
        { name: "ચીઝ પાલક ઢોસા", price: 200 },
        { name: "ચીઝ પાલક પનીર", price: 220 },
        { name: "ચીઝ આલુ પાલક", price: 200 },
        { name: "પનીર ઢોસા", price: 200 },
        { name: "ચીઝ પનીર ઢોસા", price: 220 },
        { name: "જીની ઢોસા", price: 200 },
        { name: "મિક્સ ઢોસા", price: 220 },
        { name: "પિઝ્ઝા ઢોસા", price: 260 },
      ],
    },
    {
      category: "વધારાની વસ્તુઓ",
      items: [
        { name: "સ્પેશિયલ સલાડ", price: 20 },
        { name: "કોલ્ડ્રીંક્સ", price: 20 },
        { name: "છાશ", price: 20 },
        { name: "પાણી", price: 20 },
      ]
    }
  ],
};

export default function MenuPage() {
  const [language, setLanguage] = useState<'english' | 'gujarati'>('english');

  const currentMenu = MENU_DATA[language];

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-brand uppercase tracking-[0.5em] text-xs font-bold mb-4 block"
          >
            The Art of Dosa
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black uppercase mb-8"
          >
            Our <span className="text-brand">Exquisite</span> Menu
          </motion.h1>
          <div className="w-24 h-[1px] bg-brand mx-auto mb-8 neon-glow" />
          
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-2xl mx-auto mb-12">
            <button 
              onClick={() => setLanguage(language === 'english' ? 'gujarati' : 'english')}
              className="flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest hover:border-brand transition-all group"
            >
              <Languages size={18} className="text-brand group-hover:rotate-12 transition-transform" />
              Switch to {language === 'english' ? 'Gujarati' : 'English'}
            </button>
            <button 
              className="flex items-center gap-3 px-8 py-4 glass border border-white/10 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all group"
              onClick={() => window.print()}
            >
              <Download size={18} className="text-brand group-hover:translate-y-1 transition-transform" /> 
              Print Menu
            </button>
          </div>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <AnimatePresence mode="wait">
            {currentMenu.map((section, sectionIdx) => (
              <motion.div
                key={`${language}-${section.category}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: sectionIdx * 0.1 }}
                className="glass-dark p-8 md:p-12 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden group"
              >
                {/* Decorative background element */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-brand/5 rounded-full blur-3xl group-hover:bg-brand/10 transition-all duration-700" />
                
                <h2 className="text-3xl md:text-4xl font-black uppercase mb-10 italic flex items-center gap-4">
                  <span className="text-brand">/</span> {section.category}
                </h2>

                <div className="space-y-6">
                  {section.items.map((item, itemIdx) => (
                    <div 
                      key={itemIdx} 
                      className="flex items-center justify-between group/item border-b border-white/5 pb-4 last:border-0"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-1.5 h-1.5 bg-brand rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity" />
                        <span className="text-lg font-bold uppercase tracking-wide text-gray-200 group-hover/item:text-brand transition-colors">
                          {item.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-[1px] w-8 bg-white/10" />
                        <span className="text-xl font-black text-brand tracking-tighter">
                          ₹{item.price}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Custom Order CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-24 p-12 glass border border-white/10 rounded-[60px] text-center relative overflow-hidden"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-brand/5 rounded-full blur-[120px] pointer-events-none" />
          
          <div className="relative z-10">
            <h2 className="text-3xl font-black uppercase mb-6 italic">Craving something <span className="text-brand">Custom?</span></h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto uppercase tracking-widest text-[10px] font-bold">
              We use only premium Amul products. Tell us your preference and we'll make it special.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button className="px-12 py-5 bg-brand text-white font-bold uppercase tracking-[0.3em] rounded-2xl hover:bg-brand-light transition-all shadow-[0_0_40px_rgba(255,51,0,0.4)] flex items-center gap-3">
                Order Now <ChevronRight size={18} />
              </button>
              <Link 
                to="/contact" 
                className="px-12 py-5 glass border border-white/10 text-white font-bold uppercase tracking-[0.3em] rounded-2xl hover:bg-white/5 transition-all"
              >
                Inquiry
              </Link>
            </div>
            <div className="mt-12">
              <Link to="/" className="text-gray-500 hover:text-white transition-colors uppercase tracking-[0.5em] text-[10px] font-bold">
                Return to Home Page
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

