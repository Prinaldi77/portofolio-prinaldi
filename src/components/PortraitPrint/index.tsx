import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

interface PortraitPrintProps {
  src: string;
  alt: string;
  caption: string;
  children?: React.ReactNode;
}

// Resting pose: slightly turned away from the camera so the paper reads as a physical print.
const REST_X = -2;
const REST_Y = -6;

export const PortraitPrint: React.FC<PortraitPrintProps> = ({ src, alt, caption, children }) => {
  const reduced = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.05 });
  const tiltX = useMotionValue(REST_X);
  const tiltY = useMotionValue(REST_Y);
  const springX = useSpring(tiltX, { stiffness: 90, damping: 18, mass: 0.7 });
  const springY = useSpring(tiltY, { stiffness: 90, damping: 18, mass: 0.7 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = stageRef.current?.getBoundingClientRect();
    if (!box) return;
    const nx = ((event.clientX - box.left) / box.width) * 2 - 1;
    const ny = ((event.clientY - box.top) / box.height) * 2 - 1;
    tiltY.set(REST_Y + nx * 5);
    tiltX.set(REST_X - ny * 4);
  };

  const handlePointerLeave = () => {
    tiltX.set(REST_X);
    tiltY.set(REST_Y);
  };

  const from = reduced
    ? { opacity: 0 }
    : { opacity: 0, z: -820, rotateZ: -12 };
  const to = reduced
    ? { opacity: 1 }
    : { opacity: 1, z: 0, rotateZ: -3 };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#08080A] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 [perspective:1600px]"
    >
      {/* Faint grid keeps the dark panel from reading as an empty box on mobile. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <div className="relative z-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)] lg:items-center lg:gap-12 xl:grid-cols-[minmax(0,1fr)_minmax(0,24rem)]">
        <motion.div
          style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
          className="mx-auto mb-10 w-full max-w-[250px] sm:max-w-[280px] lg:order-2 lg:mb-0 lg:max-w-none"
        >
          <motion.figure
            initial={from}
            animate={inView ? to : from}
            transition={{ duration: reduced ? 0.25 : 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="m-0 select-none"
          >
            <div className="group relative bg-[#F4F2ED] p-[3%] shadow-[0_30px_70px_-28px_rgba(0,0,0,0.95)] ring-1 ring-black/15 dark:ring-white/20">
              <div className="relative overflow-hidden bg-[#D7D4CC]">
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  decoding="async"
                  className="block w-full aspect-[4/5] object-cover grayscale transition-[filter] duration-500 group-hover:grayscale-0"
                />

                {/* Darkroom develop: the paper starts blank and resolves into the portrait. */}
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: reduced ? 0 : 1 }}
                  animate={{ opacity: reduced || inView ? 0 : 1 }}
                  transition={{ duration: reduced ? 0 : 1.15, delay: reduced ? 0 : 0.25, ease: 'easeInOut' }}
                  className="pointer-events-none absolute inset-0 bg-[#E8E6E0]"
                />
              </div>
              <figcaption className="mt-[4%] px-[1%] font-mono text-[8px] sm:text-[9px] font-bold uppercase leading-[1.4] tracking-[0.14em] text-neutral-600 line-clamp-2">
                {caption}
              </figcaption>
            </div>
          </motion.figure>
        </motion.div>

        <div className="flex flex-col items-center text-center text-white lg:order-1 lg:items-start lg:text-left">
          {children}
        </div>
      </div>
    </div>
  );
};

export default PortraitPrint;
