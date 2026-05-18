import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Users, Utensils } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { label: 'Happy Customers', value: '10k+' },
    { label: 'Years of Experience', value: '15+' },
    { label: 'Dosa Varieties', value: '80+' },
    { label: 'Amul Butter Used', value: '500kg+' },
  ];

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Story Section */}
        <div className="flex flex-col md:flex-row items-center gap-16 mb-32">
          <div className="md:w-1/2">
            <span className="text-brand uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-black uppercase mb-8">A Legacy of <span className="text-brand">Spices</span></h1>
            <p className="text-gray-400 text-lg leading-relaxed mb-6">
              Founded with a passion for authentic South Indian flavors, JK Spicy Dosa Cafe has evolved into a local landmark for foodies who appreciate the finer details.
            </p>
            <p className="text-gray-500 text-sm leading-loose mb-12">
              Our journey started with a small stall and a big dream: to create the crispest dosa topped with the richness of Amul butter. Today, we serve over 80 varieties of dosas, each crafted with precision and love.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {stats.map(stat => (
                <div key={stat.label}>
                  <h3 className="text-3xl font-black text-brand mb-1">{stat.value}</h3>
                  <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="md:w-1/2 relative">
             <div className="absolute inset-0 bg-brand/10 blur-[120px] rounded-full" />
             <div className="relative z-10 glass-dark p-4 rounded-[60px] rotate-3 shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1541614101331-1a5a3a194e92?q=80&w=800&auto=format&fit=crop" 
                 alt="Chef" 
                 className="w-full h-auto rounded-[50px]"
               />
             </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {[
            { icon: ShieldCheck, title: 'Quality First', desc: 'We never compromise on the quality of our batter or toppings.' },
            { icon: Heart, title: 'Made with Love', desc: 'Every dosa is a masterpiece created by our dedicated chefs.' },
            { icon: Users, title: 'Community', desc: 'A place where families and friends gather for a spicy treat.' },
            { icon: Utensils, title: 'Innovation', desc: 'From Jini to Pizza dosa, we keep reinventing the classics.' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="glass-dark p-8 rounded-[40px] border-white/5 hover:border-brand/30 transition-all text-center"
            >
              <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-6">
                 <item.icon className="text-brand" size={32} />
              </div>
              <h3 className="text-lg font-bold uppercase tracking-widest mb-4">{item.title}</h3>
              <p className="text-gray-500 text-xs leading-loose">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
