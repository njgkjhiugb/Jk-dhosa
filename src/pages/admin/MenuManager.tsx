import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit2, Trash2, X, Save, Search, Filter } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  category: string;
  isAvailable: boolean;
  isFeatured: boolean;
}

export default function MenuManager() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const { register, handleSubmit, reset, setValue } = useForm();

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    setIsLoading(true);
    try {
      const stored = localStorage.getItem('mock_menu');
      if (stored) {
        setItems(JSON.parse(stored));
      } else {
        setItems([]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: any) => {
    const payload = {
      ...data,
      price: Number(data.price),
      updatedAt: new Date().toISOString(),
    };

    try {
      let newItems;
      if (editingItem) {
        newItems = items.map(it => it.id === editingItem.id ? { ...it, ...payload } : it);
      } else {
        const newItem: MenuItem = {
          ...payload,
          id: Date.now().toString(),
          createdAt: new Date().toISOString()
        };
        newItems = [newItem, ...items];
      }
      
      setItems(newItems);
      localStorage.setItem('mock_menu', JSON.stringify(newItems));

      setIsModalOpen(false);
      reset();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this dish?")) {
      try {
        const newItems = items.filter(it => it.id !== id);
        setItems(newItems);
        localStorage.setItem('mock_menu', JSON.stringify(newItems));
      } catch (e) {
        console.error(e);
      }
    }
  };

  const openModal = (item?: MenuItem) => {
    if (item) {
      setEditingItem(item);
      setValue('name', item.name);
      setValue('price', item.price);
      setValue('category', item.category);
      setValue('isAvailable', item.isAvailable);
      setValue('isFeatured', item.isFeatured);
    } else {
      setEditingItem(null);
      reset();
    }
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="relative w-full md:w-96">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
           <input 
              type="text" 
              placeholder="Filter menu items..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-3 pl-12 pr-6 text-sm focus:border-brand focus:outline-none"
           />
        </div>
        <button 
          onClick={() => openModal()}
          className="px-6 py-3 bg-brand text-white font-bold uppercase tracking-widest text-xs rounded-2xl neon-glow hover:bg-brand-light transition-all flex items-center gap-2"
        >
          <Plus size={18} /> Add New Dish
        </button>
      </div>

      <div className="glass-dark rounded-[40px] overflow-hidden border-white/5">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-white/5 bg-white/5">
              <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-500">Dish Name</th>
              <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-500">Category</th>
              <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-500">Price</th>
              <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-500">Status</th>
              <th className="px-8 py-6 text-[10px] uppercase tracking-widest font-bold text-gray-500 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-white/5 transition-colors group">
                <td className="px-8 py-6 font-bold uppercase tracking-wide group-hover:text-brand transition-colors text-sm">
                  {item.name}
                  {item.isFeatured && <span className="ml-2 text-[8px] bg-brand/20 text-brand px-2 py-0.5 rounded-full">Featured</span>}
                </td>
                <td className="px-8 py-6 text-xs text-gray-400 font-bold uppercase tracking-widest">{item.category}</td>
                <td className="px-8 py-6 font-black text-lg">₹{item.price}</td>
                <td className="px-8 py-6">
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                    item.isAvailable ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                  }`}>
                    {item.isAvailable ? 'Available' : 'Sold Out'}
                  </span>
                </td>
                <td className="px-8 py-6 text-right space-x-2">
                  <button onClick={() => openModal(item)} className="p-2 hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(item.id)} className="p-2 hover:bg-red-500/10 rounded-xl text-gray-400 hover:text-red-500 transition-all"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {isLoading && <div className="p-24 text-center text-gray-500 text-xl">Loading menu data...</div>}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg glass-dark p-10 rounded-[60px] border-white/10 shadow-2xl"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-8 right-8 text-gray-500 hover:text-white"
              ><X /></button>

              <h2 className="text-3xl font-black uppercase tracking-tighter mb-8">
                {editingItem ? 'Edit' : 'New'} <span className="text-brand">Dish</span>
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Dish Name</label>
                  <input {...register('name')} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none" required />
                </div>
                
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Price (₹)</label>
                    <input type="number" {...register('price')} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none" required />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Category</label>
                    <select {...register('category')} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none appearance-none">
                      <option value="Paper">Paper</option>
                      <option value="Fancy Dosa">Fancy Dosa</option>
                      <option value="Gravy Item">Gravy Item</option>
                      <option value="Extras">Extras</option>
                    </select>
                  </div>
                </div>

                <div className="flex gap-12 pt-4">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" {...register('isAvailable')} className="w-5 h-5 accent-brand bg-white/5 border border-white/10 rounded cursor-pointer" />
                    <span className="text-xs uppercase tracking-widest font-bold text-gray-400 group-hover:text-white transition-colors">Is Available</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" {...register('isFeatured')} className="w-5 h-5 accent-brand bg-white/5 border border-white/10 rounded cursor-pointer" />
                    <span className="text-xs uppercase tracking-widest font-bold text-gray-400 group-hover:text-white transition-colors">Is Featured</span>
                  </label>
                </div>

                <div className="pt-8">
                  <button type="submit" className="w-full py-5 bg-brand hover:bg-brand-light text-white font-bold uppercase tracking-[0.3em] rounded-3xl neon-glow transition-all flex items-center justify-center gap-2">
                    <Save size={18} /> Save Discovery
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
