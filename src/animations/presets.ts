import type { MotionProps } from 'motion/react';

/**
 * Пресеты появления блоков. Возвращают готовый набор motion-пропов,
 * который раскладывается в компонент спредом:
 *
 *     <motion.div {...blurReveal({ from: -100 })} />
 *
 * Значения по умолчанию совпадают с самым частым вариантом на сайте,
 * поэтому большинство вызовов переопределяют одно-два поля.
 */
type Reveal = Pick<MotionProps, 'initial' | 'whileInView' | 'viewport' | 'transition'>;

const BLUR_FROM = 'blur(16px)';
const BLUR_TO = 'blur(0px)';
const VIEWPORT_ONCE = { once: true };
const SHAKE_KEYFRAMES = [0, -5, 5, -3, 3, -2, 2, 0];

type BlurRevealOptions = {
  /** Ось въезда: 'x' — сбоку, 'y' — сверху. */
  axis?: 'x' | 'y';
  /** Стартовое смещение в пикселях. */
  from?: number;
  duration?: number;
  delay?: number;
  /** Доля блока во вьюпорте, после которой стартует анимация. */
  amount?: number;
};

/** Въезд блока со сдвигом и расфокусом. */
export const blurReveal = ({
  axis = 'x',
  from = 100,
  duration = 1.4,
  delay = 0,
  amount,
}: BlurRevealOptions = {}): Reveal => ({
  initial: { [axis]: from, opacity: 0, filter: BLUR_FROM },
  whileInView: { [axis]: 0, opacity: 1, filter: BLUR_TO },
  viewport: amount === undefined ? VIEWPORT_ONCE : { once: true, amount },
  transition: { duration, ease: 'easeOut', delay },
});

/** Проявление без сдвига. */
export const fadeReveal = ({
  duration,
  amount,
}: {
  duration: number;
  amount: number;
}): Reveal => ({
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true, amount },
  transition: { duration, ease: 'easeOut' },
});

/** Короткая «дрожь» блока при появлении. */
export const shakeReveal = (delay: number): Reveal => ({
  initial: { x: 0 },
  whileInView: { x: SHAKE_KEYFRAMES },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: 'easeInOut', delay },
});

/** Въезд по вертикали сразу после маунта — для первого экрана. */
export const slideInOnMount = ({
  from,
  delay,
}: {
  from: number;
  delay: number;
}): Pick<MotionProps, 'initial' | 'animate' | 'transition'> => ({
  initial: { opacity: 0, y: from },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: 'easeOut', delay },
});

/** Пульсация текста кнопки-призыва. */
export const PULSE_KEYFRAMES = { scale: [1, 1.13, 1] };

export const PULSE_TRANSITION: MotionProps['transition'] = {
  duration: 0.8,
  repeat: Infinity,
  repeatDelay: 1.5,
  ease: 'easeInOut',
  delay: 2,
};
