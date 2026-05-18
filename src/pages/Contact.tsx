import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Send, ExternalLink } from 'lucide-react';
import { APP_CONFIG } from '../constants';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInstagramSend = (e: React.FormEvent) => {
    e.preventDefault();
    // As discussed, Instagram doesn't support pre-filled message text via URL
    // but we can construct the message for clarity and open the chat
    window.open('https://ig.me/m/jk_spicy_dosa_cafe', '_blank');
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-brand uppercase tracking-[0.5em] text-xs font-bold mb-4 block">Get in Touch</span>
          <h1 className="text-5xl md:text-7xl font-display font-black uppercase italic mb-8">Visit <span className="text-brand">The Cafe</span></h1>
          <div className="w-24 h-[1px] bg-brand mx-auto mb-12" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div className="lg:col-span-1 space-y-8">
            <div className="glass-dark p-8 rounded-[40px] border-white/5 space-y-8">
              <div className="flex gap-6 items-start">
                <div className="p-4 bg-brand/10 rounded-2xl">
                  <Phone className="text-brand" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Reservations</h3>
                  <a 
                    href={`https://wa.me/${APP_CONFIG.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-display font-bold hover:text-brand transition-colors"
                  >
                    +91 98251 23020
                  </a>
                </div>
              </div>

              <a 
                href={APP_CONFIG.mapsLink}
                target="_blank"
                rel="noopener noreferrer" 
                className="flex gap-6 items-start group/loc p-4 -m-4 rounded-3xl hover:bg-white/5 transition-all"
              >
                <div className="p-4 bg-brand/10 rounded-2xl group-hover/loc:bg-brand group-hover/loc:text-white transition-all">
                  <MapPin className="text-brand group-hover/loc:text-white" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2 flex items-center gap-2">
                    Location <ExternalLink size={12} className="opacity-0 group-hover/loc:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-sm font-serif italic text-gray-300 leading-relaxed">{APP_CONFIG.address}</p>
                </div>
              </a>

              <div className="flex gap-6 items-start">
                <div className="p-4 bg-brand/10 rounded-2xl">
                  <Clock className="text-brand" />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">Business Hours</h3>
                  <p className="text-sm text-gray-300">Mon - Sun: {APP_CONFIG.businessHours.allDays}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-6 justify-center">
               <a 
                 href={APP_CONFIG.instagram} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="w-16 h-16 rounded-full glass border-white/10 flex items-center justify-center hover:bg-brand hover:border-brand transition-all text-white"
               >
                 <Instagram size={28} />
               </a>
               <a 
                 href={APP_CONFIG.facebook} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="w-16 h-16 rounded-full glass border-white/10 flex items-center justify-center hover:bg-brand hover:border-brand transition-all text-white"
               >
                 <Facebook size={28} />
               </a>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="glass-dark p-12 rounded-[60px] border-white/5">
               <h2 className="text-3xl font-display font-black italic uppercase italic tracking-tighter mb-8 italic">Direct <span className="text-brand">Inquiry</span></h2>
               <form onSubmit={handleInstagramSend} className="space-y-6">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-4">Full Name</label>
                      <input 
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none" 
                        placeholder="John Doe" 
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-4">Email Address</label>
                      <input 
                        required
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none" 
                        placeholder="john@example.com" 
                      />
                    </div>
                 </div>
                 <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-4">Message</label>
                    <textarea 
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      rows={6} 
                      className="w-full bg-white/5 border border-white/10 rounded-[40px] py-6 px-8 text-sm focus:border-brand focus:outline-none" 
                      placeholder="How can we help you?" 
                    />
                 </div>
                 <button 
                   type="submit"
                   className="w-full py-6 bg-brand hover:bg-brand-light text-white font-bold uppercase tracking-[0.4em] rounded-3xl neon-glow transition-all flex items-center justify-center gap-4 group"
                 >
                    Send to Instagram <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                 </button>
                 <p className="text-[10px] text-gray-500 text-center uppercase tracking-widest mt-4">
                   Note: Instagram will open for direct messaging.
                 </p>
               </form>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
