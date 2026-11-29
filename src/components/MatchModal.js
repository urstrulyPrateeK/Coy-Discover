"use client";

import { motion, AnimatePresence } from "framer-motion";
import { HiHeart, HiXMark } from "react-icons/hi2";
import { useEffect, useState } from "react";

const CONFETTI_COLORS = ["#FF6B8A", "#FF3366", "#8B5CF6", "#FFD700", "#00D4FF", "#FF8C42"];

function ConfettiPiece({ color, delay }) {
  const left = Math.random() * 100;
  const size = 6 + Math.random() * 8;
  const duration = 2 + Math.random() * 2;

  return (
    <div
      className="confetti-piece"
      style={{
        left: `${left}%`,
        width: size,
        height: size,
        backgroundColor: color,
        borderRadius: Math.random() > 0.5 ? "50%" : "2px",
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
      }}
    />
  );
}

export default function MatchModal({ profile, onClose }) {
  const [confetti, setConfetti] = useState([]);

  useEffect(() => {
    const pieces = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      delay: Math.random() * 1.5,
    }));
    setConfetti(pieces);
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <div className="absolute inset-0 bg-black/80 backdrop-blur-md" />

        {confetti.map((piece) => (
          <ConfettiPiece key={piece.id} color={piece.color} delay={piece.delay} />
        ))}

        <motion.div
          className="relative z-10 flex flex-col items-center px-8 text-center"
          initial={{ scale: 0.5, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ type: "spring", damping: 15, stiffness: 200, delay: 0.1 }}
        >
          <motion.div
            className="mb-6"
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", damping: 10, stiffness: 150, delay: 0.3 }}
          >
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-coy-pink to-coy-rose flex items-center justify-center match-pulse">
              <HiHeart className="text-4xl text-white" />
            </div>
          </motion.div>

          <motion.h2
            className="text-4xl font-extrabold gradient-text mb-2"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            It's a Match!
          </motion.h2>

          <motion.p
            className="text-white/50 text-sm mb-8 max-w-[260px]"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            You and {profile.name} liked each other
          </motion.p>

          <motion.div
            className="flex items-center gap-4 mb-10"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-coy-pink ring-4 ring-coy-pink/20">
              <img
                src={profile.photo}
                alt={profile.name}
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.button
            onClick={onClose}
            className="px-8 py-3 rounded-full bg-gradient-to-r from-coy-pink to-coy-rose text-white font-semibold text-sm hover:shadow-lg hover:shadow-coy-pink/25 transition-all active:scale-95"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Keep Swiping
          </motion.button>

          <button
            onClick={onClose}
            className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
          >
            <HiXMark className="text-white/60" />
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
