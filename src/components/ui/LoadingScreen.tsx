import { motion } from 'framer-motion';

export default function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative"
      >
        {/* Glow effect */}
        <div className="absolute inset-0 bg-brand/30 blur-3xl rounded-full" />
        
        {/* Logo */}
        <motion.img 
          src="/logo.png" 
          alt="JK" 
          className="h-32 md:h-48 relative z-10"
          initial={{ filter: "brightness(0)" }}
          animate={{ filter: "brightness(1.5)" }}
          transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
          onError={(e) => {
            e.currentTarget.src = 'https://placehold.co/200x200/black/white?text=JK';
          }}
        />

        {/* Particles */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 left-1/2 w-1 h-1 bg-brand rounded-full"
            initial={{ x: 0, y: 0, opacity: 0 }}
            animate={{ 
              x: (Math.random() - 0.5) * 400, 
              y: (Math.random() - 0.5) * 400,
              opacity: [0, 1, 0],
              scale: [1, 2, 0]
            }}
            transition={{ 
              duration: 2 + Math.random() * 2, 
              repeat: Infinity,
              delay: Math.random() * 2
            }}
          />
        ))}
      </motion.div>

      <motion.div 
        className="mt-12 overflow-hidden h-[1px] w-48 bg-white/10"
        initial={{ width: 0 }}
        animate={{ width: 192 }}
        transition={{ duration: 2, ease: "easeInOut" }}
      >
        <motion.div 
          className="h-full bg-brand"
          initial={{ x: '-100%' }}
          animate={{ x: '100%' }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
      
      <p className="mt-4 text-[10px] uppercase tracking-[0.4em] text-white/40">
        Authentic Dosa Experience
      </p>
    </div>
  );
}
