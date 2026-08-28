import { motion } from 'motion/react';
import { blurReveal } from '../../animations/presets';
import { SectionPhoto } from '../ui/SectionPhoto';
import styles from './History.module.scss';

const BLOCK_REVEAL = blurReveal({ from: 100, amount: 0.4 });

export const History = () => {
  return (
    <div className={styles.history}>
      <motion.div {...BLOCK_REVEAL} className={styles.block}>
        <div className={styles.description}>
          За 200+ мероприятий я работал с компаниями, чьи имена знают все. Но каждое событие - будь
          то камерная свадьба или масштабный корпоратив я провожу так,
        </div>
        <div className={styles.slogan}>будто оно единственное</div>
      </motion.div>

      <SectionPhoto className={styles.photo} src="/images/histor.jpg" />
    </div>
  );
};
