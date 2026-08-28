import { motion } from 'motion/react';
import { slideInOnMount } from '../../animations/presets';
import { CtaButton } from '../ui/CtaButton';
import { SectionPhoto } from '../ui/SectionPhoto';
import styles from './Hero.module.scss';

const INFO_TOP_REVEAL = slideInOnMount({ from: -50, delay: 0.5 });
const INFO_BOTTOM_REVEAL = slideInOnMount({ from: 50, delay: 1.5 });

type HeroProps = {
  onBookingClick: () => void;
};

export const Hero = ({ onBookingClick }: HeroProps) => {
  return (
    <div className={styles.hero}>
      <div className={styles.header}>
        <div className={styles.name}>Василий</div>
        <div className={styles.secondName}>ГОГУНСКИЙ</div>

        <div className={styles.regals}>
          <div className={styles.regal}>Ведущий</div>
          <div className={styles.regalCircle}></div>
          <div className={styles.regal}>Вокалист</div>
          <div className={styles.regalCircle}></div>
          <div className={styles.regal}>Гитарист</div>
        </div>
      </div>

      <SectionPhoto className={styles.photo} src="/images/hero.png" priority />

      <div className={styles.bottom}>
        <div className={styles.info}>
          <motion.div {...INFO_TOP_REVEAL} className={styles.infoTop}>
            События проходят.
          </motion.div>
          <motion.div {...INFO_BOTTOM_REVEAL} className={styles.infoBottom}>
            Эмоции остаются.
          </motion.div>
        </div>

        <CtaButton
          label="Забронировать видеосозвон"
          onClick={onBookingClick}
          className={styles.button}
        />
      </div>
    </div>
  );
};
