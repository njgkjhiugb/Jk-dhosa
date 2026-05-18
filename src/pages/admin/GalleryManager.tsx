import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Image as ImageIcon, Plus, Trash2, X, Upload, Save, Cloud, CheckCircle2 } from 'lucide-react';
import { useForm } from 'react-hook-form';

interface GalleryImage {
  id: string;
  url: string;
  category: string;
  caption?: string;
  type?: 'image' | 'video';
}

export default function GalleryManager() {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDriveConnected, setIsDriveConnected] = useState(false);
  const { register, handleSubmit, reset, watch } = useForm();
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewType, setPreviewType] = useState<'image' | 'video' | null>(null);

  const selectedFile = watch('file');

  useEffect(() => {
    fetchImages();
  }, []);

  useEffect(() => {
    if (selectedFile && selectedFile[0]) {
      const file = selectedFile[0];
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setPreviewType(file.type.startsWith('video/') ? 'video' : 'image');
      return () => URL.revokeObjectURL(url);
    } else {
      setPreviewUrl(null);
      setPreviewType(null);
    }
  }, [selectedFile]);

  const fetchImages = async () => {
    setIsLoading(true);
    try {
      const stored = localStorage.getItem('mock_gallery_images');
      if (stored) {
        setImages(JSON.parse(stored));
      } else {
        setImages([]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (data: any) => {
    const file = data.file?.[0];
    let finalUrl = data.url;
    let type = 'image';

    try {
      setIsUploading(true);
      // Simulate fake upload wait
      await new Promise(res => setTimeout(res, 1000));
      
      if (file) {
        // Just mock it locally
        finalUrl = URL.createObjectURL(file);
      }

      if (!finalUrl) {
        alert("Please select a file or enter a URL");
        return;
      }

      const newImage: GalleryImage = {
        id: Date.now().toString(),
        url: finalUrl,
        category: data.category,
        type: type as 'image' | 'video',
      };
      
      const newImages = [newImage, ...images];
      setImages(newImages);
      localStorage.setItem('mock_gallery_images', JSON.stringify(newImages));

      setIsModalOpen(false);
      reset();
      setPreviewUrl(null);
    } catch (e) {
      console.error(e);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Remove this image from gallery?")) {
      const newImages = images.filter(img => img.id !== id);
      setImages(newImages);
      localStorage.setItem('mock_gallery_images', JSON.stringify(newImages));
    }
  };

  const handleConnectDrive = async () => {
    try {
      setIsDriveConnected(true);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="space-y-8">
      {/* Google Drive Status Banner */}
      {!isDriveConnected && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-[32px] bg-brand/10 border border-brand/20 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
             <div className="p-4 bg-brand rounded-2xl text-white">
               <Cloud size={24} />
             </div>
             <div>
               <h4 className="font-bold text-lg uppercase tracking-tight">Connect Google Drive</h4>
               <p className="text-sm text-gray-400">Save all gallery photos and videos directly to your Google Drive.</p>
             </div>
          </div>
          <button 
            onClick={handleConnectDrive}
            className="px-8 py-3 bg-white text-black font-bold uppercase tracking-widest text-xs rounded-xl hover:bg-brand hover:text-white transition-all shadow-lg"
          >
            Connect Now
          </button>
        </motion.div>
      )}

      {isDriveConnected && (
        <div className="flex items-center gap-2 text-brand text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full border border-brand/20 w-fit">
           <CheckCircle2 size={12} /> Connected to Google Drive
        </div>
      )}

      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold uppercase tracking-tighter">Photo <span className="text-brand">Vault</span></h3>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-brand text-white font-bold uppercase tracking-widest text-xs rounded-2xl neon-glow flex items-center gap-2"
        >
          <Plus size={18} /> Add Photo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {images.map(img => (
          <motion.div 
            key={img.id}
            layout
            className="group relative aspect-square rounded-[32px] overflow-hidden glass-dark border-white/5"
          >
            {img.type === 'video' ? (
              <video 
                src={img.url} 
                className="w-full h-full object-cover"
                muted
                onMouseEnter={(e) => e.currentTarget.play()}
                onMouseLeave={(e) => e.currentTarget.pause()}
              />
            ) : (
              <img src={img.url} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            )}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
               <button 
                 onClick={() => handleDelete(img.id)}
                 className="p-3 bg-red-500/20 hover:bg-red-500/40 rounded-full text-red-500 transition-all font-bold"
               >
                 <Trash2 size={20} />
               </button>
            </div>
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1 bg-brand text-[8px] font-bold uppercase tracking-widest rounded-full">{img.category}</span>
            </div>
          </motion.div>
        ))}
        {images.length === 0 && !isLoading && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="aspect-square rounded-[32px] border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-4 hover:bg-white/5 hover:border-brand/30 transition-all group"
          >
             <div className="p-4 bg-white/5 rounded-full group-hover:bg-brand/10 transition-all">
               <Plus className="text-gray-500 group-hover:text-brand" />
             </div>
             <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">Add Image</span>
          </button>
        )}
      </div>

      {isLoading && <div className="p-24 text-center text-gray-500 text-xl">Loading gallery...</div>}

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
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative w-full max-w-lg glass-dark p-10 rounded-[60px] border-white/10 shadow-2xl"
            >
              <h2 className="text-3xl font-black uppercase tracking-tighter mb-8">
                Add <span className="text-brand">Image</span>
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="flex flex-col gap-4">
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 ml-2">Media File (Image or Video)</label>
                  <label className="relative flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-white/10 rounded-[32px] hover:border-brand/40 hover:bg-white/5 transition-all cursor-pointer group/upload overflow-hidden">
                    {previewUrl ? (
                      previewType === 'video' ? (
                        <video src={previewUrl} className="absolute inset-0 w-full h-full object-cover opacity-40" muted autoPlay loop />
                      ) : (
                        <img src={previewUrl} className="absolute inset-0 w-full h-full object-cover opacity-40" />
                      )
                    ) : null}
                    
                    <div className="relative z-10 flex flex-col items-center gap-2">
                       <Upload className="text-gray-500 group-hover/upload:text-brand transition-colors" />
                       <span className="text-[10px] uppercase font-bold tracking-widest text-gray-500">
                         {selectedFile?.[0]?.name || "Click to Upload"}
                       </span>
                    </div>
                    <input type="file" {...register('file')} className="hidden" accept="image/*,video/*" />
                  </label>
                </div>

                <div className="relative flex items-center gap-4 py-2">
                  <div className="flex-1 h-px bg-white/10"></div>
                  <span className="text-[8px] uppercase font-bold tracking-widest text-gray-500">OR</span>
                  <div className="flex-1 h-px bg-white/10"></div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Image URL</label>
                  <input {...register('url')} placeholder="https://..." className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none" />
                </div>
                
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Category</label>
                  <select {...register('category')} className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none appearance-none">
                    <option value="Food">Food</option>
                    <option value="Interior">Interior</option>
                    <option value="Events">Events</option>
                  </select>
                </div>

                <div className="pt-8">
                  <button 
                    type="submit" 
                    disabled={isUploading}
                    className="w-full py-5 bg-brand hover:bg-brand-light text-white font-bold uppercase tracking-[0.3em] rounded-3xl neon-glow transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isUploading ? (
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Uploading media...
                      </div>
                    ) : (
                      <>
                        <Save size={18} /> Save to Gallery
                      </>
                    )}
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
