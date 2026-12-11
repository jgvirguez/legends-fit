import { type ReactNode, useRef } from 'react';
import { motion, useInView } from 'motion/react';

interface RevealMaskProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Masked upward line-wipe reveal inspired by Saints & Stars editorial titles. */
export function RevealMask({
  children,
  className = '',
  delay = 0,
}: RevealMaskProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.08 });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '110%', opacity: 0 }}
        animate={isInView ? { y: '0%', opacity: 1 } : { y: '110%', opacity: 0 }}
        transition={{
          duration: 0.75,
          delay,
          ease: [0.16, 1, 0.3, 1],
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface BlurRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Blur-to-sharp atmospheric entrance for subheadlines and editorial copy. */
export function BlurReveal({
  children,
  className = '',
  delay = 0.14,
}: BlurRevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.8,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface CurtainFrameProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/** Double-inverse architectural curtain wipe: observes un-transformed outer frame so children animate reliably. */
export function CurtainFrame({
  children,
  className = '',
  delay = 0,
}: CurtainFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.08 });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: '100%' }}
        animate={isInView ? { y: '0%' } : { y: '100%' }}
        transition={{
          duration: 0.9,
          delay,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="w-full h-full overflow-hidden"
      >
        <motion.div
          initial={{ y: '-100%', scale: 1.14 }}
          animate={
            isInView ? { y: '0%', scale: 1 } : { y: '-100%', scale: 1.14 }
          }
          transition={{
            duration: 0.9,
            delay,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="w-full h-full"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
