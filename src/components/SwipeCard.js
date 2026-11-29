"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { forwardRef, useImperativeHandle, useCallback } from "react";
import { HiMapPin } from "react-icons/hi2";

const SWIPE_THRESHOLD = 80;

const SwipeCard = forwardRef(function SwipeCard({ profile, isTop, stackIndex, onSwipe }, ref) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 0, 200], [-12, 0, 12]);
  const likeOpacity = useTransform(x, [0, 100], [0, 1]);
  const passOpacity = useTransform(x, [-100, 0], [1, 0]);

  const triggerSwipe = useCallback(
    (dir) => {
      const target = dir === "right" ? 600 : -600;
      animate(x, target, {
        duration: 0.35,
        ease: [0.32, 0.72, 0, 1],
        onComplete: () => {
          onSwipe(profile.id, dir === "right" ? "like" : "pass");
        },
      });
    },
    [x, profile.id, onSwipe]
  );

  useImperativeHandle(ref, () => ({ triggerSwipe }), [triggerSwipe]);

  const handleDragEnd = (_, info) => {
    if (info.offset.x > SWIPE_THRESHOLD) {
      triggerSwipe("right");
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      triggerSwipe("left");
    } else {
      animate(x, 0, { type: "spring", stiffness: 400, damping: 25 });
    }
  };

  const scale = isTop ? 1 : 1 - stackIndex * 0.05;
  const y = isTop ? 0 : stackIndex * 8;
  const zIndex = 30 - stackIndex;
  const cardOpacity = isTop ? 1 : 1 - stackIndex * 0.15;

  return (
    <motion.div className="absolute inset-0" style={{ zIndex }}>
      <motion.div
        className="w-full h-full rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing select-none"
        style={{
          x: isTop ? x : 0,
          rotate: isTop ? rotate : 0,
          scale,
          y,
          opacity: cardOpacity,
          boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
        }}
        drag={isTop ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.7}
        onDragEnd={isTop ? handleDragEnd : undefined}
      >
        <div className="relative w-full h-full bg-[#1a1a2e]">
          <img
            src={profile.photo}
            alt={profile.name}
            className="w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
          {isTop && (
            <>
              <motion.div
                className="absolute top-6 left-5 px-4 py-2 rounded-xl border-[3px] border-green-400 bg-green-400/10 -rotate-12"
                style={{ opacity: likeOpacity }}
              >
                <span className="text-green-400 font-black text-2xl tracking-widest">
                  LIKE
                </span>
              </motion.div>
              <motion.div
                className="absolute top-6 right-5 px-4 py-2 rounded-xl border-[3px] border-red-400 bg-red-400/10 rotate-12"
                style={{ opacity: passOpacity }}
              >
                <span className="text-red-400 font-black text-2xl tracking-widest">
                  NOPE
                </span>
              </motion.div>
            </>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <div className="flex items-end gap-2 mb-1.5">
              <h2 className="text-[26px] font-bold text-white leading-tight">
                {profile.name}
              </h2>
              <span className="text-lg text-white/60 font-medium pb-0.5">
                {profile.age}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-white/50 text-xs mb-3">
              <HiMapPin className="text-[#FF6B8A] shrink-0" />
              <span>{profile.location}</span>
            </div>
            <p className="text-white/65 text-[13px] leading-relaxed mb-3 line-clamp-2">
              {profile.bio}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {profile.interests.slice(0, 4).map((interest) => (
                <span
                  key={interest}
                  className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/10 text-white/60"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

export default SwipeCard;
