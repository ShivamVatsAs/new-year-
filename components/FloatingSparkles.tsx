"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Star } from "lucide-react";

interface FloatingSparkle {
  id: number;
  x: number;
  scale: number;
  duration: number;
  Icon: typeof Sparkles | typeof Star;
}

export default function FloatingSparkles() {
  const [sparkles, setSparkles] = useState<FloatingSparkle[]>([]);

  useEffect(() => {
    // interval to add new sparkles
    const interval = setInterval(() => {
      const newSparkle = {
        id: Date.now(),
        x: Math.random() * 100, // random position 0-100%
        scale: 0.5 + Math.random() * 1, // random scale 0.5-1.5
        duration: 5 + Math.random() * 10, // faster duration
        Icon: Math.random() > 0.5 ? Sparkles : Star,
      };

      setSparkles((prev) => [...prev, newSparkle]);

      // cleanup old sparkles
      setTimeout(() => {
        setSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
      }, newSparkle.duration * 1000);
    }, 1000); // add a sparkle every 1 second

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <AnimatePresence>
        {sparkles.map((sparkle) => (
          <motion.div
            key={sparkle.id}
            initial={{ y: "110vh", opacity: 0 }}
            animate={{
              y: "-10vh",
              opacity: [0, 1, 1, 0], // fade in, stay, fade out
            }}
            transition={{
              duration: sparkle.duration,
              ease: "linear",
            }}
            style={{
              position: "absolute",
              left: `${sparkle.x}%`,
            }}
          >
            <sparkle.Icon
              className="text-yellow-200/40"
              fill="currentColor"
              style={{
                width: `${sparkle.scale * 20}px`,
                height: `${sparkle.scale * 20}px`,
              }}
            />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
