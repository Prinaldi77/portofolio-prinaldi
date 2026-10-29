import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

export interface PrintScatterItem {
  src: string;
  alt: string;
  caption: string;
  tone?: 'portrait' | 'work';
}

interface PrintScatterProps {
  prints: PrintScatterItem[];
  children?: React.ReactNode;
}

interface Slot {
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  width: string;
  rotateZ: number;
  rotateY: number;
  rotateX: number;
  depth: number;
  delay: number;
  zIndex: number;
}

// Corner-anchored slots keep the centre band clear for the headline at every width.
const SLOTS: Slot[] = [
  { left: '2%', top: '15%', width: '22%', rotateZ: -7, rotateY: 10, rotateX: 3, depth: 40, delay: 0.05, zIndex: 30 },
  { left: '3%', bottom: '4%', width: '14%', rotateZ: 4, rotateY: -8, rotateX: -2, depth: -60, delay: 0.28, zIndex: 10 },
  { right: '2%', top: '8%', width: '17%', rotateZ: 6, rotateY: -11, rotateX: 2, depth: -20, delay: 0.18, zIndex: 20 },
  { right: '3%', bottom: '4%', width: '13%', rotateZ: -5, rotateY: 9, rotateX: -3, depth: -100, delay: 0.38, zIndex: 10 },
  { left: '33%', top: '1%', width: '9%', rotateZ: 9, rotateY: 4, rotateX: 4, depth: -180, delay: 0.48, zIndex: 0 },
];

const Print = ({
  item,
  slot,
  reduced,
}: {
  item: PrintScatterItem;
  slot: Slot;
  reduced: boolean;
}) => {
  const from = reduced
    ? { opacity: 0 }
    : { opacity: 0, z: -820, rotateZ: slot.rotateZ - 14 };
  const to = {
    opacity: 1,
    z: slot.depth,
    rotateZ: slot.rotateZ,
    rotateY: slot.rotateY,
    rotateX: slot.rotateX,
  };

  return (
    <motion.figure
      initial={from}
      whileInView={to}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: reduced ? 0.25 : 1.05, delay: reduced ? 0 : slot.delay, ease: [0.16, 1, 0.3, 1] }}
      style={{ left: slot.left, right: slot.right, top: slot.top, bottom: slot.bottom, width: slot.width, zIndex: slot.zIndex }}
      className="absolute m-0 select-none"
    >
      <div className="relative bg-[#F4F2ED] p-[3%] pb-[10%] shadow-[0_30px_70px_-28px_rgba(0,0,0,0.95)] ring-1 ring-black/15 dark:ring-white/20">
        <div className="relative overflow-hidden bg-[#D7D4CC]">
          <img
            src={item.src}
            alt={item.alt}
            loading="lazy"
            decoding="async"
            className={`block w-full aspect-[4/5] object-cover ${
              item.tone === 'portrait' ? 'grayscale' : ''
            }`}
          />
        </div>
        <figcaption className="absolute inset-x-0 bottom-0 px-[4%] py-[2.4%] font-mono text-[8px] sm:text-[9px] font-bold uppercase tracking-[0.18em] text-neutral-600 truncate">
          {item.caption}
        </figcaption>

        {/* Darkroom develop: the print starts as bare paper and resolves into the image. */}
        <motion.span
          aria-hidden="true"
          initial={{ opacity: reduced ? 0 : 1 }}
          whileInView={{ opacity: 0 }}
          viewport={{ once: true, margin: '-70px' }}
          transition={{ duration: reduced ? 0 : 1.15, delay: reduced ? 0 : slot.delay + 0.25, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 bg-[#E8E6E0]"
        />
      </div>
    </motion.figure>
  );
};

export const PrintScatter: React.FC<PrintScatterProps> = ({ prints, children }) => {
  const reduced = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const springX = useSpring(tiltX, { stiffness: 90, damping: 18, mass: 0.7 });
  const springY = useSpring(tiltY, { stiffness: 90, damping: 18, mass: 0.7 });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const box = stageRef.current?.getBoundingClientRect();
    if (!box) return;
    const nx = ((event.clientX - box.left) / box.width) * 2 - 1;
    const ny = ((event.clientY - box.top) / box.height) * 2 - 1;
    tiltY.set(nx * 5);
    tiltX.set(-ny * 4);
  };

  const handlePointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#08080A] px-5 py-14 sm:px-8 sm:py-20 lg:py-24 [perspective:1600px]"
    >
      {/* Faint grid keeps the dark panel from reading as an empty box on mobile. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px]"
      />

      <motion.div
        style={{ rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' }}
        className="pointer-events-none absolute inset-0 hidden lg:block"
      >
        {prints.slice(0, SLOTS.length).map((item, index) => (
          <Print key={`${item.caption}-${index}`} item={item} slot={SLOTS[index]} reduced={reduced} />
        ))}
      </motion.div>

      {/* Compact pair for narrow screens: same flight-in, no scatter. */}
      {prints.length > 0 && (
        <div className="relative mb-10 flex items-end justify-center gap-3 lg:hidden">
          {prints.slice(0, 2).map((item, index) => (
            <motion.div
              key={`mobile-${item.caption}-${index}`}
              initial={reduced ? { opacity: 0 } : { opacity: 0, z: -420 }}
              whileInView={{ opacity: 1, z: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: reduced ? 0.25 : 0.85, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              style={{ rotate: index === 0 ? -5 : 4 }}
              className="w-[38%] max-w-[190px]"
            >
              <div className="bg-[#F4F2ED] p-1.5 pb-5 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.9)]">
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  decoding="async"
                  className={`block w-full aspect-[4/5] object-cover ${item.tone === 'portrait' ? 'grayscale' : ''}`}
                />
                <div className="mt-1.5 font-mono text-[8px] font-bold uppercase tracking-[0.16em] text-neutral-500 truncate">
                  {item.caption}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto flex max-w-xl flex-col items-center text-center text-white">
        {children}
      </div>
    </div>
  );
};

export default PrintScatter;
