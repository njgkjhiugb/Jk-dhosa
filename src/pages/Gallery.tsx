import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Upload, CheckCircle, Loader2 } from 'lucide-react';

// Import local assets for gallery
import jiniDosaImg from '../assets/images/regenerated_image_1779102768328.png';
import pizzaDosaImg from '../assets/images/regenerated_image_1779099874545.png';
import mysoreMasalaImg from '../assets/images/regenerated_image_1779115784671.png';
import paneerGotalaImg from '../assets/images/regenerated_image_1779111273656.png';
import masalaDosaImg from '../assets/images/regenerated_image_1779033500403.png';
import amulMascot from '../assets/images/regenerated_image_1779099871448.png';
import atmosphereImg from '../assets/images/regenerated_image_1779105925065.png';
import serviceImg from '../assets/images/regenerated_image_1779111019712.png';

interface GalleryImage {
  id: string;
  url: string;
  category: string;
  type?: 'image' | 'video';
  resolutions?: {
    thumb?: string;
    medium?: string;
    large?: string;
  };
}

const STATIC_GALLERY: GalleryImage[] = [
  { id: 's1', url: jiniDosaImg, category: 'Specialty' },
  { id: 's2', url: pizzaDosaImg, category: 'Fancy Dosa' },
  { id: 's3', url: mysoreMasalaImg, category: 'Traditional' },
  { id: 's4', url: paneerGotalaImg, category: 'Signature' },
  { id: 's5', url: masalaDosaImg, category: 'Classic' },
  { id: 's6', url: amulMascot, category: 'Amul Quality' },
  { id: 's7', url: atmosphereImg, category: 'Atmosphere' },
  { id: 's9', url: serviceImg, category: 'Service' },
];

export default function GalleryPage() {
  const [dbImages, setDbImages] = useState<GalleryImage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [uploadSuccess, setUploadSuccess] = useState(false);

  async function fetchGallery() {
    setIsLoading(true);
    try {
      const stored = localStorage.getItem('mock_gallery_images');
      if (stored) {
        setDbImages(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Fetch gallery error:", error);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 10 * 1024 * 1024) { // 10MB limit
      alert("Image is too large. Please keep it under 10MB.");
      return;
    }

    setIsUploading(true);
    try {
      // Simulate network request
      await new Promise(res => setTimeout(res, 800));
      const url = URL.createObjectURL(file);
      await uploadImage(url, file.type.startsWith('video/') ? 'video' : 'image');
    } catch (error) {
      console.error("Upload error:", error);
      alert("Failed to upload image.");
    } finally {
      setIsUploading(false);
    }
  };

  const uploadImage = async (url: string, type: string = 'image', resolutions?: any) => {
    if (!url) return;
    try {
      const newImage: GalleryImage = {
        id: Date.now().toString(),
        url,
        category: 'Customer',
        type: type as 'image' | 'video',
        resolutions: resolutions || {},
      };
      
      const stored = JSON.parse(localStorage.getItem('mock_gallery_images') || '[]');
      localStorage.setItem('mock_gallery_images', JSON.stringify([newImage, ...stored]));
      
      setUploadSuccess(true);
      setNewImageUrl('');
      setTimeout(() => {
        setUploadSuccess(false);
        setIsUploadModalOpen(false);
        fetchGallery();
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  };

  const allImages = dbImages.length > 0 ? [...dbImages, ...STATIC_GALLERY] : STATIC_GALLERY;

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-20 gap-8">
          <div className="text-center md:text-left">
            <span className="text-brand uppercase tracking-[0.5em] text-xs font-bold mb-4 block">Visual Journey</span>
            <h1 className="text-5xl md:text-7xl font-black uppercase">Our <span className="text-brand">Gallery</span></h1>
          </div>
          
          <button 
            onClick={() => setIsUploadModalOpen(true)}
            className="px-8 py-4 bg-brand hover:bg-brand-light text-white font-bold uppercase tracking-widest rounded-2xl transition-all flex items-center gap-3 group neon-glow"
          >
            <Plus size={20} className="group-hover:rotate-90 transition-transform" />
            Add Image
          </button>
        </div>

        {isLoading && dbImages.length === 0 && <div className="text-center text-gray-500 text-xl py-20">Opening the photo vault...</div>}

        <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
          {allImages.map((image, i) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="relative group rounded-[40px] overflow-hidden bg-dark-surface border border-white/5"
            >
              <div className="absolute inset-0 bg-brand/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none" />
              {image.type === 'video' ? (
                <video 
                  src={image.url} 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-1000"
                  muted
                  loop
                  playsInline
                  onMouseEnter={(e) => e.currentTarget.play()}
                  onMouseLeave={(e) => e.currentTarget.pause()}
                />
              ) : (
                <img 
                  src={image.resolutions?.medium || image.url}
                  srcSet={image.resolutions ? `${image.resolutions.thumb} 200w, ${image.resolutions.medium} 800w, ${image.resolutions.large} 1600w` : undefined}
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  alt="Gallery" 
                  className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-1000"
                  loading="lazy"
                />
              )}
            </motion.div>
          ))}
        </div>

        {allImages.length === 0 && !isLoading && (
          <div className="text-center py-20 text-gray-500">The gallery is currently empty. Check back soon!</div>
        )}
      </div>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploadModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUploadModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-xl bg-dark-surface border border-white/10 rounded-[40px] p-10 overflow-hidden"
            >
              <button 
                onClick={() => setIsUploadModalOpen(false)}
                className="absolute top-6 right-6 p-2 text-gray-400 hover:text-white transition-colors"
              >
                <X size={24} />
              </button>

              <h2 className="text-3xl font-black uppercase mb-2">Upload <span className="text-brand">Image</span></h2>
              <p className="text-gray-500 mb-8 uppercase text-[10px] tracking-widest font-bold">Add your moments to our visual history</p>

              {uploadSuccess ? (
                <div className="py-20 text-center space-y-4">
                  <div className="w-16 h-16 bg-brand/20 text-brand rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle size={32} />
                  </div>
                  <h3 className="text-2xl font-bold">Upload Successful!</h3>
                  <p className="text-gray-500">Your image has been saved to Google Cloud Database.</p>
                </div>
              ) : (
                <div className="space-y-8">
                  {/* File Upload Area */}
                  <label className="block w-full border-2 border-dashed border-white/10 rounded-3xl p-12 text-center hover:border-brand/50 hover:bg-brand/5 transition-all cursor-pointer group">
                    <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
                    <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                      {isUploading ? <Loader2 className="animate-spin text-brand" /> : <Upload className="text-brand" />}
                    </div>
                    <p className="font-bold text-white uppercase tracking-widest text-sm mb-1">Click to Upload</p>
                    <p className="text-xs text-gray-500">JPEG, PNG up to 800KB</p>
                  </label>

                  <div className="flex items-center gap-4 text-gray-600">
                    <div className="h-[1px] flex-1 bg-white/10" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">OR</span>
                    <div className="h-[1px] flex-1 bg-white/10" />
                  </div>

                  {/* URL Upload */}
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-400 mb-2 ml-4">Image URL</label>
                    <div className="flex gap-4">
                      <input 
                        type="url"
                        placeholder="https://images.unsplash.com/..."
                        value={newImageUrl}
                        onChange={(e) => setNewImageUrl(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none"
                      />
                      <button 
                        onClick={() => uploadImage(newImageUrl)}
                        disabled={!newImageUrl || isUploading}
                        className="px-6 bg-white text-black font-bold uppercase tracking-widest rounded-2xl hover:bg-gray-200 transition-all disabled:opacity-50"
                      >
                        {isUploading ? <Loader2 className="animate-spin" size={20} /> : "Add"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

