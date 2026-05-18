import { Link } from 'react-router-dom';
import { Instagram, Facebook, Phone, MapPin, Clock } from 'lucide-react';
import { APP_CONFIG } from '../../constants';
import footerLogo from '../../assets/images/regenerated_image_1779035427387.png';

export default function Footer() {
  return (
    <footer className="bg-dark-surface border-t border-dark-border py-16">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="col-span-1 md:col-span-1">
          <img 
            src={footerLogo} 
            alt="JK Logo" 
            className="h-16 mb-6 object-contain"
            onError={(e) => {
              e.currentTarget.src = 'https://placehold.co/100x100/black/white?text=JK';
            }}
          />
          <p className="text-gray-400 text-sm leading-relaxed mb-6 font-serif italic">
            {APP_CONFIG.tagline}. We use only premium Amul products for the best taste.
          </p>
          <div className="flex gap-4">
            <a 
              href={APP_CONFIG.instagram} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-dark-border hover:bg-brand hover:border-brand transition-all"
            >
              <Instagram size={18} />
            </a>
            <a 
              href={APP_CONFIG.facebook} 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-dark-border hover:bg-brand hover:border-brand transition-all"
            >
              <Facebook size={18} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {['Home', 'Menu', 'Gallery', 'About', 'Reviews', 'Contact'].map((item) => (
              <li key={item}>
                <Link to={item === 'Home' ? '/' : `/${item.toLowerCase()}`} className="text-gray-400 hover:text-brand transition-colors text-sm">
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Signature Dishes</h4>
          <ul className="space-y-4">
            {['Cheese Jini Dosa', 'Pizza Dosa', 'Garlic Dosa', 'Chocolate Paper', 'Mysore Dosa'].map((item) => (
              <li key={item} className="text-gray-400 text-sm italic font-serif">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-6">Contact Us</h4>
          <a 
            href={APP_CONFIG.mapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex gap-3 text-gray-400 text-sm hover:text-brand transition-colors"
          >
            <MapPin className="text-brand shrink-0" size={18} />
            <p>{APP_CONFIG.address}</p>
          </a>
          <a 
            href={`https://wa.me/${APP_CONFIG.whatsappNumber}?text=Hello! I'm reaching out from your website.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex gap-3 text-gray-400 text-sm hover:text-brand transition-colors"
          >
            <Phone className="text-brand shrink-0" size={18} />
            <p>+91 98251 23020</p>
          </a>
          <div className="flex gap-3 text-gray-400 text-sm">
            <Clock className="text-brand shrink-0" size={18} />
            <div>
              <p>Mon - Sun: {APP_CONFIG.businessHours.allDays}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-dark-border flex flex-col md:row justify-between items-center gap-4 text-xs text-gray-500 uppercase tracking-widest">
        <p>© {new Date().getFullYear()} JK Spicy Dosa Cafe. All rights reserved.</p>
        <Link to="/admin" className="hover:text-white transition-colors">Admin Login</Link>
      </div>
    </footer>
  );
}
