import { useState, useEffect } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { APP_CONFIG } from '../../constants';

export default function SettingsManager() {
  const [settings, setSettings] = useState<any>({
    phone: APP_CONFIG.whatsappNumber,
    whatsapp: APP_CONFIG.whatsappNumber,
    hours: APP_CONFIG.businessHours.allDays,
    address: APP_CONFIG.address
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setIsLoading(true);
    try {
      const stored = localStorage.getItem('mock_settings');
      if (stored) {
        setSettings(JSON.parse(stored));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      localStorage.setItem('mock_settings', JSON.stringify({
        ...settings,
        updatedAt: new Date().toISOString()
      }));
      // Fake network request
      await new Promise(res => setTimeout(res, 500));
      alert("Settings saved successfully!");
    } catch (e) {
      console.error(e);
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="p-24 text-center text-gray-500 font-serif italic text-xl">Loading configuration...</div>;

  return (
    <div className="glass-dark p-12 md:p-24 rounded-[60px]">
       <h3 className="text-3xl font-display font-black italic mb-8 uppercase tracking-tighter">System <span className="text-brand">Settings</span></h3>
       
       <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl">
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Shop Phone</label>
              <input 
                value={settings.phone}
                onChange={e => setSettings({...settings, phone: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none" 
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">WhatsApp Number (with country code)</label>
              <input 
                value={settings.whatsapp}
                onChange={e => setSettings({...settings, whatsapp: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none" 
              />
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Business Hours</label>
              <input 
                value={settings.hours}
                onChange={e => setSettings({...settings, hours: e.target.value})}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none" 
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Restaurant Address</label>
              <textarea 
                value={settings.address}
                onChange={e => setSettings({...settings, address: e.target.value})}
                rows={3}
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none resize-none" 
              />
            </div>
          </div>
       </div>

       <div className="mt-12 pt-12 border-t border-white/5">
         <button 
           onClick={handleSave}
           disabled={isSaving}
           className="px-12 py-5 bg-brand hover:bg-brand-light text-white font-bold uppercase tracking-[0.3em] rounded-3xl neon-glow transition-all flex items-center justify-center gap-3 disabled:opacity-50"
         >
           {isSaving ? <Loader2 className="animate-spin" /> : <Save size={20} />}
           {isSaving ? 'Saving...' : 'Commit Changes'}
         </button>
       </div>
    </div>
  );
}
