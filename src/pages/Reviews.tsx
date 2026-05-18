import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, MessageSquare, Send, CheckCircle, Loader2 } from 'lucide-react';
import { APP_CONFIG } from '../constants';

interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  isApproved: boolean;
  createdAt?: any;
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ author: '', rating: 5, text: '' });

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setIsLoading(true);
    try {
      const stored = localStorage.getItem('mock_reviews');
      if (stored) {
        const allReviews = JSON.parse(stored);
        setReviews(allReviews.filter((r: Review) => r.isApproved));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      // Simulate fake wait
      await new Promise(res => setTimeout(res, 800));

      const newReview: Review = {
        id: Date.now().toString(),
        author: formData.author,
        rating: Number(formData.rating),
        text: formData.text,
        isApproved: false,
        createdAt: new Date().toISOString()
      };

      const stored = JSON.parse(localStorage.getItem('mock_reviews') || '[]');
      localStorage.setItem('mock_reviews', JSON.stringify([newReview, ...stored]));

      setIsSubmitted(true);
      setFormData({ author: '', rating: 5, text: '' });
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-32 pb-24 px-6 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Review List */}
          <div>
            <span className="text-brand uppercase tracking-[0.3em] text-xs font-bold mb-4 block">Feedback</span>
            <div className="flex flex-col md:flex-row items-center gap-6 mb-12">
              <h1 className="text-5xl md:text-7xl font-black uppercase">Guest <span className="text-brand">Voices</span></h1>
              <a 
                href={APP_CONFIG.reviewLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 border border-brand/30 rounded-2xl text-brand text-[10px] font-bold uppercase tracking-widest hover:bg-brand hover:text-white transition-all flex items-center gap-2"
              >
                <div className="w-2 h-2 rounded-full bg-brand animate-pulse" />
                Review on Google Maps
              </a>
            </div>
            
            <div className="space-y-8">
              {reviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                  className="glass-dark p-8 rounded-[40px] border-white/5 relative group"
                >
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} className={i < review.rating ? 'text-brand fill-brand' : 'text-gray-700'} />
                      ))}
                    </div>
                    <span className="text-[10px] uppercase font-bold text-gray-600 tracking-widest">
                      {review.createdAt?.toDate().toLocaleDateString() || 'Recently'}
                    </span>
                  </div>
                  <p className="text-white text-lg leading-relaxed mb-6">"{review.text}"</p>
                  <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-brand/20 border border-brand/40 flex items-center justify-center text-[10px] font-bold text-brand uppercase">
                       {review.author[0]}
                     </div>
                     <span className="text-sm font-bold uppercase tracking-widest">{review.author}</span>
                  </div>
                </motion.div>
              ))}
              {reviews.length === 0 && !isLoading && (
                <div className="p-12 glass-dark rounded-[40px] text-center text-gray-500">
                  Be the first to share your experience!
                </div>
              )}
              {isLoading && <div className="text-gray-500 text-xl">Hearing the voices...</div>}
            </div>
          </div>

          {/* Review Form */}
          <div className="lg:sticky lg:top-32 h-fit">
            <div className="glass-dark p-10 md:p-12 rounded-[60px] border-white/10 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand/5 rounded-bl-full pointer-events-none" />
               
               <h2 className="text-3xl font-black uppercase tracking-tighter mb-8">Share Your <span className="text-brand">Experience</span></h2>
               
               {!isSubmitted ? (
                 <form onSubmit={onSubmit} className="space-y-6">
                   <div className="grid grid-cols-2 gap-6">
                     <div>
                       <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Name</label>
                       <input 
                         value={formData.author}
                         onChange={e => setFormData({...formData, author: e.target.value})}
                         className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none" 
                         placeholder="Your name" 
                         required 
                       />
                     </div>
                     <div>
                       <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Rating</label>
                       <select 
                         value={formData.rating}
                         onChange={e => setFormData({...formData, rating: Number(e.target.value)})}
                         className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:border-brand focus:outline-none appearance-none"
                       >
                         <option value="5">Exclusive 5 Stars</option>
                         <option value="4">Great 4 Stars</option>
                         <option value="3">Good 3 Stars</option>
                         <option value="2">Fair 2 Stars</option>
                         <option value="1">Poor 1 Star</option>
                       </select>
                     </div>
                   </div>
                   
                   <div>
                     <label className="block text-[10px] uppercase tracking-widest font-bold text-gray-500 mb-2 ml-2">Your Review</label>
                     <textarea 
                       value={formData.text}
                       onChange={e => setFormData({...formData, text: e.target.value})}
                       rows={4} 
                       className="w-full bg-white/5 border border-white/10 rounded-3xl py-4 px-6 text-sm focus:border-brand focus:outline-none" 
                       placeholder="How was the dosa?" 
                       required 
                     />
                   </div>

                   <button 
                     type="submit" 
                     disabled={isSubmitting}
                     className="w-full py-5 bg-brand hover:bg-brand-light text-white font-bold uppercase tracking-[0.3em] rounded-3xl neon-glow transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                   >
                     {isSubmitting ? <Loader2 className="animate-spin" size={18} /> : 'Submit Review'}
                     {!isSubmitting && <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                   </button>
                 </form>
               ) : (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="text-center py-20"
                 >
                   <CheckCircle className="text-brand mx-auto mb-6" size={80} />
                   <h3 className="text-2xl font-black uppercase mb-4">Thank You!</h3>
                   <p className="text-gray-500">Your review has been submitted for moderation. We appreciate your feedback.</p>
                   <button 
                     onClick={() => setIsSubmitted(false)}
                     className="mt-12 text-brand uppercase tracking-widest text-[10px] font-bold border-b border-brand pb-1"
                   >
                     Write another review
                   </button>
                 </motion.div>
               )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
