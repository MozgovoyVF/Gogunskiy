import { motion } from 'motion/react';
import styles from './Scream.module.scss';

export const Scream = () => {
  return (
    <div className={styles.scream}>
      <motion.div
        initial={{
          x: -100,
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
        <div className={styles.title}>По образованию я инженер компьютерных сетей</div>
        <div className={styles.slogan}>Но правое полушарие</div>
        <div className={styles.description}>
          в итоге взяло верх - и я не жалею об этом ни секунды
        </div>
      </motion.div>
      <div className={styles.photo}>
        <picture>
          <source srcSet="/images/scream.avif" type="image/avif" />
          <source srcSet="/images/scream.webp" type="image/webp" />

          <img
            src="/images/scream.png"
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
