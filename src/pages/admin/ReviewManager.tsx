import { useState, useEffect } from 'react';
import { Check, Trash2, X, Star } from 'lucide-react';

interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  isApproved: boolean;
  createdAt: any;
}

export default function ReviewManager() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    setIsLoading(true);
    try {
      const stored = localStorage.getItem('mock_reviews');
      if (stored) {
        setReviews(JSON.parse(stored));
      } else {
        setReviews([]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleApprove = async (id: string) => {
    try {
      const stored = JSON.parse(localStorage.getItem('mock_reviews') || '[]');
      const updated = stored.map((r: Review) => r.id === id ? { ...r, isApproved: true } : r);
      localStorage.setItem('mock_reviews', JSON.stringify(updated));
      fetchReviews();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this review?")) {
      try {
        const stored = JSON.parse(localStorage.getItem('mock_reviews') || '[]');
        const updated = stored.filter((r: Review) => r.id !== id);
        localStorage.setItem('mock_reviews', JSON.stringify(updated));
        fetchReviews();
      } catch (e) {
        console.error(e);
      }
    }
  };

  return (
    <div className="space-y-8">
      <div className="glass-dark rounded-[40px] overflow-hidden border-white/5">
        <div className="p-8 border-b border-white/5">
          <h2 className="text-2xl font-black uppercase tracking-tight">Review <span className="text-brand">Moderation</span></h2>
        </div>

        <div className="divide-y divide-white/5">
          {reviews.length === 0 && !isLoading && (
            <div className="p-12 text-center text-gray-500">No reviews found in the system.</div>
          )}
          
          {reviews.map((review) => (
            <div key={review.id} className="p-8 hover:bg-white/5 transition-all group flex flex-col md:flex-row justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-4">
                  <span className="font-bold uppercase tracking-wide text-brand">{review.author}</span>
                  <div className="flex gap-1 text-yellow-500">
                    {Array.from({ length: review.rating }).map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                  </div>
                  {!review.isApproved && (
                    <span className="text-[8px] bg-yellow-500/10 text-yellow-500 px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">Pending</span>
                  )}
                </div>
                <p className="text-sm text-gray-400 leading-relaxed">"{review.text}"</p>
                <div className="text-[10px] text-gray-600 uppercase tracking-widest font-bold">
                  {review.createdAt ? new Date(review.createdAt).toLocaleDateString() : 'Just now'}
                </div>
              </div>
              
              <div className="flex gap-2 items-center">
                {!review.isApproved && (
                  <button 
                    onClick={() => handleApprove(review.id)}
                    className="flex items-center gap-2 px-4 py-2 bg-green-500/20 text-green-500 hover:bg-green-500/30 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all"
                  >
                    <Check size={14} /> Approve
                  </button>
                )}
                <button 
                  onClick={() => handleDelete(review.id)}
                  className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            </div>
          ))}
          
          {isLoading && <div className="p-24 text-center text-gray-500 text-xl">Loading reviews...</div>}
        </div>
      </div>
    </div>
  );
}
