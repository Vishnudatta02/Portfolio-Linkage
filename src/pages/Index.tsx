import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero.jpg';

const Index = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="relative min-h-screen w-full overflow-hidden cursor-pointer"
      onClick={() => navigate('/visit')}
    >
      {/* Hero Background */}
      <motion.div
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        className="absolute inset-0"
      >
        <img
          src={heroImage}
          alt="Portfolio Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
      </motion.div>

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-start min-h-screen p-6 pt-16 md:pt-20">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.7, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-3xl md:text-4xl lg:text-5xl text-white font-bold tracking-tight opacity-70 mb-4"
        >
          Welcome to my portfolio
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 0.8, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg md:text-xl text-white font-medium opacity-80"
        >
          Click anywhere to explore
        </motion.p>
      </div>
    </motion.div>
  );
};

export default Index;