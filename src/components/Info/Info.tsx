import { motion } from 'motion/react';
import { blurReveal } from '../../animations/presets';
import { SectionPhoto } from '../ui/SectionPhoto';
import styles from './Info.module.scss';

const BLOCK_REVEAL = blurReveal({ from: 100, amount: 0.4 });

export const Info = () => {
  return (
    <div className={styles.info}>
      <motion.div {...BLOCK_REVEAL} className={styles.block}>
        <div className={styles.slogan}>Профессионально пою и играю на гитаре</div>
        <div className={styles.description}>
          Закончил барменские курсы, КМС по многоборью, обожаю велосипед и вселенную Марвел. Я из
          двойняшек - и мечтаю о мальчике и девочке, небольшом современном доме на берегу озера и
          возможности объездить наш многогранный мир
        </div>
      </motion.div>

      <SectionPhoto className={styles.photo} src="/images/info.png" />
    </div>
  );
};
