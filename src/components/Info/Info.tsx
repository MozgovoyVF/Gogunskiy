import { motion } from 'motion/react';
import styles from './Info.module.scss';

export const Info = () => {
  return (
    <div className={styles.info}>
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
        <div className={styles.slogan}>Профессионально пою и играю на гитаре</div>
        <div className={styles.description}>
          Закончил барменские курсы, КМС по многоборью, обожаю велосипед и вселенную Марвел. Я из
          двойняшек - и мечтаю о мальчике и девочке, небольшом современном доме на берегу озера и
          возможности объездить наш многогранный мир
        </div>
      </motion.div>
      <div className={styles.photo}>
        <picture>
          <source srcSet="/images/info.avif" type="image/avif" />
          <source srcSet="/images/info.webp" type="image/webp" />

          <img
            src="/images/info.png"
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
