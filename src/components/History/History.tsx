import { motion } from 'motion/react';
import styles from './History.module.scss';

export const History = () => {
  return (
    <div className={styles.history}>
      <motion.div
        initial={{
          x: 100,
          opacity: 0,
          filter: 'blur(16px)',
        }}
        whileInView={{
          x: 0,
          opacity: 1,
          filter: 'blur(0px)',
        }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{
          duration: 1.4,
          ease: 'easeOut',
        }}
        className={styles.block}
      >
        <div className={styles.description}>
          За 200+ мероприятий я работал с компаниями, чьи имена знают все. Но каждое событие - будь
          то камерная свадьба или масштабный корпоратив я провожу так,
        </div>
        <div className={styles.slogan}>будто оно единственное</div>
      </motion.div>
      <div className={styles.photo}>
        <picture>
          <source srcSet="/images/histor.avif" type="image/avif" />
          <source srcSet="/images/histor.webp" type="image/webp" />

          <img
            src="/images/histor.jpg"
            width={900}
            height={1350}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
    </div>
  );
};
