"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useState, useRef } from "react";
import { HiHeart, HiXMark, HiMapPin } from "react-icons/hi2";

const SWIPE_THRESHOLD = 100;
const ROTATION_FACTOR = 15;

export default function SwipeCard({ profile, isTop, stackIndex, onSwipe }) {
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-300, 0, 300], [-ROTATION_FACTOR, 0, ROTATION_FACTOR]);
  const likeOpacity = useTransform(x, [0, 80], [0, 1]);
  const passOpacity = useTransform(x, [-80, 0], [1, 0]);
  const scale = useTransform(
    x,
    [-300, 0, 300],
    [0.95, 1, 0.95]
  );

  const [exitX, setExitX] = useState(0);
  const constraintsRef = useRef(null);

  const triggerSwipe = (direction) => {
    const target = direction === "right" ? 500 : -500;
    setExitX(target);
    animate(x, target, {
      duration: 0.4,
      ease: [0.32, 0.72, 0, 1],
      onComplete: () => {
        onSwipe(profile.id, direction === "right" ? "like" : "pass");
      },
    });
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.x > SWIPE_THRESHOLD) {
      triggerSwipe("right");
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      triggerSwipe("left");
    }
  };

  const bgScale = isTop ? 1 : 1 - stackIndex * 0.04;
  const bgY = isTop ? 0 : stackIndex * -12;
  const bgOpacity = isTop ? 1 : 1 - stackIndex * 0.2;

  return (
    <motion.div
      ref={constraintsRef}
      className="absolute inset-0"
      style={{
        zIndex: 10 - stackIndex,
      }}
    >
      <motion.div
        className="w-full h-full rounded-3xl overflow-hidden cursor-grab active:cursor-grabbing card-shadow select-none"
        style={{
          x: isTop ? x : 0,
          rotate: isTop ? rotate : 0,
          scale: isTop ? scale : bgScale,
          y: bgY,
          opacity: bgOpacity,
        }}
        drag={isTop ? "x" : false}
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.9}
        onDragEnd={isTop ? handleDragEnd : undefined}
        initial={false}
        animate={exitX !== 0 ? { x: exitX, opacity: 0 } : {}}
        transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
      >
        <div className="relative w-full h-full bg-coy-card">
          <img
            src={profile.photo}
            alt={profile.name}
            className="w-full h-full object-cover"
            draggable={false}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

          {isTop && (
            <>
              <motion.div
                className="absolute top-8 left-6 px-4 py-2 rounded-xl border-2 border-green-400 bg-green-400/10"
                style={{ opacity: likeOpacity }}
              >
                <span className="text-green-400 font-extrabold text-xl tracking-wider uppercase">
                  Like
                </span>
              </motion.div>

              <motion.div
                className="absolute top-8 right-6 px-4 py-2 rounded-xl border-2 border-red-400 bg-red-400/10"
                style={{ opacity: passOpacity }}
              >
                <span className="text-red-400 font-extrabold text-xl tracking-wider uppercase">
                  Nope
                </span>
              </motion.div>
            </>
          )}

          <div className="absolute bottom-0 left-0 right-0 p-5 pb-20">
            <div className="flex items-end gap-2 mb-2">
              <h2 className="text-2xl font-bold text-white leading-tight">
                {profile.name}
              </h2>
              <span className="text-lg text-white/70 font-medium mb-0.5">
                {profile.age}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-white/50 text-xs mb-3">
              <HiMapPin className="text-coy-pink shrink-0" />
              <span>{profile.location}</span>
            </div>

            <p className="text-white/70 text-sm leading-relaxed mb-3 line-clamp-2">
              {profile.bio}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {profile.interests.slice(0, 4).map((interest) => (
                <span
                  key={interest}
                  className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-white/10 text-white/70 backdrop-blur-sm"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>

          {isTop && (
            <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-6">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  triggerSwipe("left");
                }}
                className="w-14 h-14 rounded-full glass flex items-center justify-center border border-red-400/30 hover:border-red-400/60 transition-all hover:scale-110 active:scale-95"
              >
                <HiXMark className="text-2xl text-red-400" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  triggerSwipe("right");
                }}
                className="w-14 h-14 rounded-full glass flex items-center justify-center border border-green-400/30 hover:border-green-400/60 transition-all hover:scale-110 active:scale-95"
              >
                <HiHeart className="text-2xl text-green-400" />
              </button>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
