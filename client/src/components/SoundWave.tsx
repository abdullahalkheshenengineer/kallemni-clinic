import { motion } from "framer-motion";

interface SoundWaveProps {
  className?: string;
  color?: string;
  opacity?: number;
}

export default function SoundWave({ className = "", color = "#1B4D4A", opacity = 0.08 }: SoundWaveProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 1440 320"
      preserveAspectRatio="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <motion.path
        d="M0,160 C120,200 240,100 360,160 C480,220 600,80 720,160 C840,240 960,100 1080,160 C1200,220 1320,120 1440,160 L1440,320 L0,320 Z"
        fill={color}
        fillOpacity={opacity}
        initial={{ d: "M0,160 C120,200 240,100 360,160 C480,220 600,80 720,160 C840,240 960,100 1080,160 C1200,220 1320,120 1440,160 L1440,320 L0,320 Z" }}
        animate={{
          d: [
            "M0,160 C120,200 240,100 360,160 C480,220 600,80 720,160 C840,240 960,100 1080,160 C1200,220 1320,120 1440,160 L1440,320 L0,320 Z",
            "M0,180 C120,140 240,200 360,140 C480,80 600,220 720,140 C840,60 960,200 1080,140 C1200,80 1320,180 1440,140 L1440,320 L0,320 Z",
            "M0,160 C120,200 240,100 360,160 C480,220 600,80 720,160 C840,240 960,100 1080,160 C1200,220 1320,120 1440,160 L1440,320 L0,320 Z",
          ],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.path
        d="M0,200 C160,160 320,240 480,200 C640,160 800,240 960,200 C1120,160 1280,220 1440,200 L1440,320 L0,320 Z"
        fill={color}
        fillOpacity={opacity * 0.7}
        animate={{
          d: [
            "M0,200 C160,160 320,240 480,200 C640,160 800,240 960,200 C1120,160 1280,220 1440,200 L1440,320 L0,320 Z",
            "M0,220 C160,260 320,180 480,220 C640,260 800,180 960,220 C1120,260 1280,190 1440,220 L1440,320 L0,320 Z",
            "M0,200 C160,160 320,240 480,200 C640,160 800,240 960,200 C1120,160 1280,220 1440,200 L1440,320 L0,320 Z",
          ],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5,
        }}
      />
    </svg>
  );
}
