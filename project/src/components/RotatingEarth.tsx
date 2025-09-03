import React from 'react';
import { motion } from 'framer-motion';

const RotatingEarth: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <motion.div
        className="relative w-48 h-48 rounded-full bg-gradient-to-br from-blue-400 via-green-400 to-blue-600 shadow-2xl shadow-blue-500/30"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        {/* Continents overlay */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-br from-green-500/80 via-yellow-500/60 to-green-600/80 opacity-70" />
        
        {/* Cloud layer */}
        <motion.div
          className="absolute inset-2 rounded-full bg-white/20 backdrop-blur-sm"
          animate={{ rotate: -360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Atmosphere glow */}
        <div className="absolute -inset-4 rounded-full bg-blue-400/30 blur-xl" />
        
        {/* Subtle grid lines */}
        <div className="absolute inset-0 rounded-full border border-white/20" />
        <div className="absolute inset-0 rounded-full border-l border-r border-white/10" />
        <div className="absolute inset-0 rounded-full border-t border-b border-white/10" />
      </motion.div>
    </div>
  );
};

export default RotatingEarth;