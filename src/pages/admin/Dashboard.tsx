import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Utensils, 
  Image as ImageIcon, 
  MessageSquare, 
  Settings, 
  LogOut, 
  Plus, 
  TrendingUp, 
  Users, 
  Star 
} from 'lucide-react';
import adminLogoImg from '../../assets/images/regenerated_image_1779035427387.png';

// Sub-components
import MenuManager from './MenuManager';
import GalleryManager from './GalleryManager';
import ReviewManager from './ReviewManager';
import SettingsManager from './SettingsManager';

const tabs = [
  { name: 'Overview', icon: LayoutDashboard, path: '/admin/dashboard' },
  { name: 'Menu', icon: Utensils, path: '/admin/dashboard/menu' },
  { name: 'Gallery', icon: ImageIcon, path: '/admin/dashboard/gallery' },
  { name: 'Reviews', icon: MessageSquare, path: '/admin/dashboard/reviews' },
  { name: 'Settings', icon: Settings, path: '/admin/dashboard/settings' },
];

export default function AdminDashboard() {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check for hardcoded bypass session
    const isMockAdmin = localStorage.getItem('is_admin') === 'true';
    if (isMockAdmin) {
      setUser({ email: 'jkspicydosacafe@gmail.com', displayName: 'Super Admin' });
      setIsLoading(false);
    } else {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('is_admin');
    navigate('/admin');
  };

  if (isLoading) return null;

  return (
    <div className="min-h-screen bg-[#050505] flex flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-dark-surface border-r border-dark-border flex flex-col p-6 sticky top-0 h-auto md:h-screen">
        <div className="flex items-center gap-3 mb-12 px-2">
          <img src={adminLogoImg} alt="JK" className="h-10" onError={(e) => e.currentTarget.src = 'https://placehold.co/50x50/black/white?text=JK'} />
          <div className="flex flex-col">
            <span className="text-white font-bold text-xs uppercase tracking-widest">Admin</span>
            <span className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Control Panel</span>
          </div>
        </div>

        <nav className="flex-grow space-y-2">
          {tabs.map((tab) => {
            const isActive = location.pathname === tab.path;
            const Icon = tab.icon;
            return (
              <Link
                key={tab.path}
                to={tab.path}
                className={`flex items-center gap-4 px-4 py-3 rounded-2xl transition-all group ${
                  isActive 
                  ? 'bg-brand text-white neon-glow' 
                  : 'text-gray-400 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon size={18} className={isActive ? 'text-white' : 'group-hover:text-brand transition-colors'} />
                <span className="text-sm font-bold uppercase tracking-widest">{tab.name}</span>
              </Link>
            );
          })}
        </nav>

        <button 
          onClick={handleLogout}
          className="flex items-center gap-4 px-4 py-3 rounded-2xl text-gray-500 hover:text-brand hover:bg-brand/5 transition-all mt-auto"
        >
          <LogOut size={18} />
          <span className="text-sm font-bold uppercase tracking-widest">Sign Out</span>
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-6 md:p-12 overflow-y-auto">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-gray-500 text-[10px] uppercase tracking-[0.4em] font-bold mb-2">Workspace / {tabs.find(t => t.path === location.pathname)?.name || 'Overview'}</h2>
            <h1 className="text-3xl font-display font-black uppercase italic italic tracking-tighter">
              Manage Your <span className="text-brand">Cafe</span>
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="flex flex-col text-right hidden md:flex">
               <span className="text-white text-sm font-bold">{user?.email}</span>
               <span className="text-gray-500 text-[10px] uppercase tracking-widest">Owner (Verified)</span>
             </div>
             <div className="w-12 h-12 rounded-2xl bg-brand/20 border border-brand/40 flex items-center justify-center">
                <Users className="text-brand" />
             </div>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<Overview />} />
          <Route path="/menu" element={<MenuManager />} />
          <Route path="/gallery" element={<GalleryManager />} />
          <Route path="/reviews" element={<ReviewManager />} />
          <Route path="/settings" element={<SettingsManager />} />
        </Routes>
      </main>
    </div>
  );
}

function Overview() {
  const navigate = useNavigate();
  const stats = [
    { label: 'Menu Items', value: '48', icon: Utensils, trend: '+4 this month', color: 'text-blue-500' },
    { label: 'Gallery Photos', value: '24', icon: ImageIcon, trend: 'Updated 2d ago', color: 'text-purple-500' },
    { label: 'Customer Reviews', value: '128', icon: Star, trend: '4.8 Average', color: 'text-yellow-500' },
    { label: 'Profile Views', value: '2.4k', icon: TrendingUp, trend: '+12% vs last week', color: 'text-brand' },
  ];

  return (
    <div className="space-y-12">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-dark p-6 rounded-3xl border-white/5"
          >
            <div className="flex justify-between items-start mb-4">
               <div className={`p-3 bg-white/5 rounded-xl ${stat.color}`}>
                 <stat.icon size={20} />
               </div>
               <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{stat.label}</span>
            </div>
            <h3 className="text-3xl font-display font-black mb-1">{stat.value}</h3>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{stat.trend}</p>
          </motion.div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="glass-dark p-8 rounded-[40px]">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-xl font-display font-bold uppercase italic italic tracking-tighter">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <button onClick={() => navigate('/admin/dashboard/menu')} className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-white/5 hover:bg-brand/10 hover:border-brand/30 border border-transparent transition-all group">
              <Plus className="text-brand group-hover:scale-110 transition-transform" />
              <span className="text-[10px] uppercase font-bold tracking-widest">New Menu Item</span>
            </button>
            <button onClick={() => navigate('/admin/dashboard/gallery')} className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-white/5 hover:bg-brand/10 hover:border-brand/30 border border-transparent transition-all group">
              <ImageIcon className="text-brand group-hover:scale-110 transition-transform" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Upload Photo</span>
            </button>
            <button onClick={() => navigate('/admin/dashboard/reviews')} className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-white/5 hover:bg-brand/10 hover:border-brand/30 border border-transparent transition-all group">
              <Star className="text-brand group-hover:scale-110 transition-transform" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Moderate Review</span>
            </button>
            <button onClick={() => navigate('/admin/dashboard/settings')} className="flex flex-col items-center gap-3 p-6 rounded-3xl bg-white/5 hover:bg-brand/10 hover:border-brand/30 border border-transparent transition-all group">
              <LayoutDashboard className="text-brand group-hover:scale-110 transition-transform" />
              <span className="text-[10px] uppercase font-bold tracking-widest">Edit Banners</span>
            </button>
          </div>
        </div>

        <div className="glass-dark p-8 rounded-[40px]">
           <h3 className="text-xl font-display font-bold uppercase italic italic tracking-tighter mb-8">System Status</h3>
           <div className="space-y-6">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                 <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-green-500 neon-glow" />
                    <span className="text-sm font-bold uppercase tracking-widest">Local Database</span>
                 </div>
                 <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Connected</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                 <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-green-500 neon-glow" />
                    <span className="text-sm font-bold uppercase tracking-widest">Authentication</span>
                 </div>
                 <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Active</span>
              </div>
              <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                 <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse" />
                    <span className="text-sm font-bold uppercase tracking-widest">Image Storage</span>
                 </div>
                 <span className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Local Only</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
