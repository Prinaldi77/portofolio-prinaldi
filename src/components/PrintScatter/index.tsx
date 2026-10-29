import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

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
  width: string;
  indent: string;
  rotateZ: number;
  rotateY: number;
  rotateX: number;
  depth: number;
  delay: number;
}

// Prints live in flow columns, so they can never collide with the statement or clip the panel.
const LEFT_SLOTS: Slot[] = [
  { width: 'w-full max-w-[236px]', indent: 'mr-auto', rotateZ: -6, rotateY: 11, rotateX: 3, depth: 40, delay: 0.05 },
  { width: 'w-[68%] max-w-[168px]', indent: 'ml-auto mr-[6%]', rotateZ: 5, rotateY: -9, rotateX: -3, depth: -70, delay: 0.3 },
];

const RIGHT_SLOTS: Slot[] = [
  { width: 'w-[86%] max-w-[224px]', indent: 'ml-auto', rotateZ: 6, rotateY: -12, rotateX: 2, depth: -20, delay: 0.18 },
  { width: 'w-[58%] max-w-[158px]', indent: 'ml-[10%] mr-auto', rotateZ: -4, rotateY: 8, rotateX: -2, depth: -100, delay: 0.4 },
];

const Print = ({
  item,
  slot,
  reduced,
  inView,
}: {
  item: PrintScatterItem;
  slot: Slot;
  reduced: boolean;
  inView: boolean;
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
      animate={inView ? to : from}
      transition={{ duration: reduced ? 0.25 : 1.05, delay: reduced ? 0 : slot.delay, ease: [0.16, 1, 0.3, 1] }}
      className={`m-0 select-none ${slot.width} ${slot.indent}`}
    >
      <div className="relative bg-[#F4F2ED] p-[3%] shadow-[0_30px_70px_-28px_rgba(0,0,0,0.95)] ring-1 ring-black/15 dark:ring-white/20">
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

          {/* Darkroom develop: the paper starts blank and resolves into the image. */}
          <motion.span
            aria-hidden="true"
            initial={{ opacity: reduced ? 0 : 1 }}
            animate={{ opacity: reduced || inView ? 0 : 1 }}
            transition={{ duration: reduced ? 0 : 1.15, delay: reduced ? 0 : slot.delay + 0.25, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-0 bg-[#E8E6E0]"
          />
        </div>
        <figcaption className="mt-[4%] px-[1%] font-mono text-[8px] sm:text-[9px] font-bold uppercase leading-[1.4] tracking-[0.14em] text-neutral-600 line-clamp-2">
          {item.caption}
        </figcaption>
      </div>
    </motion.figure>
  );
};

export const PrintScatter: React.FC<PrintScatterProps> = ({ prints, children }) => {
  const reduced = useReducedMotion() ?? false;
  const stageRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(stageRef, { once: true, amount: 0.05 });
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

  const leftPrints = prints.slice(0, LEFT_SLOTS.length);
  const rightPrints = prints.slice(LEFT_SLOTS.length, LEFT_SLOTS.length + RIGHT_SLOTS.length);
  const tiltStyle = { rotateX: springX, rotateY: springY, transformStyle: 'preserve-3d' as const };

  return (
    <div
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#08080A] px-5 py-14 sm:px-8 sm:py-16 lg:px-10 lg:py-20 [perspective:1600px]"
    >
      {/* Faint grid keeps the dark panel from reading as an empty box on mobile. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px]"
      />

      {/* Compact pair for narrow screens: same flight-in, no scatter. */}
      {prints.length > 0 && (
        <div className="relative mb-10 flex items-end justify-center gap-3 lg:hidden">
          {prints.slice(0, 2).map((item, index) => (
            <motion.div
              key={`mobile-${item.caption}-${index}`}
              initial={reduced ? { opacity: 0 } : { opacity: 0, z: -420 }}
              animate={inView ? { opacity: 1, z: 0 } : { opacity: 0, z: reduced ? 0 : -420 }}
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

      <div className="relative z-10 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)_minmax(0,1fr)] lg:items-center lg:gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,36rem)_minmax(0,1fr)]">
        <motion.div
          style={tiltStyle}
          className="hidden lg:flex lg:flex-col lg:justify-center lg:gap-5"
        >
          {leftPrints.map((item, index) => (
            <Print key={`left-${item.caption}-${index}`} item={item} slot={LEFT_SLOTS[index]} reduced={reduced} inView={inView} />
          ))}
        </motion.div>

        <div className="flex flex-col items-center text-center text-white lg:max-w-xl lg:justify-self-center">
          {children}
        </div>

        <motion.div
          style={tiltStyle}
          className="hidden lg:flex lg:flex-col lg:justify-center lg:gap-5"
        >
          {rightPrints.map((item, index) => (
            <Print key={`right-${item.caption}-${index}`} item={item} slot={RIGHT_SLOTS[index]} reduced={reduced} inView={inView} />
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default PrintScatter;
