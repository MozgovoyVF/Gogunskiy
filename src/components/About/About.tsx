import { motion } from 'motion/react';
import { fadeReveal, shakeReveal } from '../../animations/presets';
import { SectionPhoto } from '../ui/SectionPhoto';
import styles from './About.module.scss';

/** Цифры о себе — появляются по очереди с шагом 0.5с. */
const STATS = [
  { value: '8+', label: 'ЛЕТ ОПЫТА' },
  { value: '200+', label: 'СЧАСТЛИВЫХ СОБЫТИЙ' },
  { value: '100%', label: 'ОТДАЧИ И ЭНЕРГИИ' },
].map((stat, index) => ({ ...stat, reveal: shakeReveal(1 + index * 0.5) }));

const PHOTO_REVEAL = fadeReveal({ duration: 3, amount: 0.6 });

export const About = () => {
  return (
    <div className={styles.about}>
      <div className={styles.header}>
        <div className={styles.title}>ОБО МНЕ</div>
        <div className={styles.description}>Инженер, которого позвало правое полушарие</div>
      </div>
      <div className={styles.content}>
        <div className={styles.top}>
          {STATS.map(({ value, label, reveal }) => (
            <motion.div key={label} {...reveal} className={styles.exp}>
              {value} <br /> {label}
            </motion.div>
          ))}
        </div>
        <div className={styles.line}></div>
        <div className={styles.bot}>
          <div className={styles.name}> МЕНЯ ЗОВУТ ВАСИЛИЙ ГОГУНСКИЙ,</div>
          <div className={styles.history}>
            МНЕ 30 ЛЕТ. ВЫРОС В ПРЕКРАСНОЙ КАРЕЛИИ - ТАМ, ГДЕ ВОДА, ЛЕC И ТИШИНА УЧАТ
          </div>
          <div className={styles.slogan}>чувствовать настоящее</div>
        </div>
      </div>

      <SectionPhoto className={styles.photo} src="/images/about.png" reveal={PHOTO_REVEAL} />
    </div>
  );
};
