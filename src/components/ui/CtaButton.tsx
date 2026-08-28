import { motion } from 'motion/react';
import { PULSE_KEYFRAMES, PULSE_TRANSITION } from '../../animations/presets';
import styles from './CtaButton.module.scss';

type CtaButtonProps = {
  label: string;
  onClick: () => void;
  /** Класс секции с шириной и отступами. */
  className: string;
  /**
   * Когда запускать пульсацию текста: на первом экране кнопка видна сразу,
   * в остальных секциях — только когда доедет до вьюпорта.
   */
  pulseOn?: 'mount' | 'view';
};

export const CtaButton = ({ label, onClick, className, pulseOn = 'mount' }: CtaButtonProps) => (
  <button className={`${styles.button} ${className}`} type="button" onClick={onClick}>
    <motion.span
      {...(pulseOn === 'mount'
        ? { animate: PULSE_KEYFRAMES }
        : { whileInView: PULSE_KEYFRAMES })}
      transition={PULSE_TRANSITION}
      className={styles.buttonText}
    >
      {label}
    </motion.span>

    <img src="/svg/arrow.svg" alt="arrow" className={styles.arrow} />
  </button>
);
