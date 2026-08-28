import { motion } from 'motion/react';
import { blurReveal } from '../../animations/presets';
import { SectionPhoto } from '../ui/SectionPhoto';
import styles from './Scream.module.scss';

const BLOCK_REVEAL = blurReveal({ from: -100, amount: 0.4 });

export const Scream = () => {
  return (
    <div className={styles.scream}>
      <motion.div {...BLOCK_REVEAL} className={styles.block}>
        <div className={styles.title}>По образованию я инженер компьютерных сетей</div>
        <div className={styles.slogan}>Но правое полушарие</div>
        <div className={styles.description}>
          в итоге взяло верх - и я не жалею об этом ни секунды
        </div>
      </motion.div>

      <SectionPhoto className={styles.photo} src="/images/scream.png" />
    </div>
  );
};
