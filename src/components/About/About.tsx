import { motion } from 'motion/react';
import styles from './About.module.scss';

export const About = () => {
  return (
    <div className={styles.about}>
      <div className={styles.header}>
        <div className={styles.title}>ОБО МНЕ</div>
        <div className={styles.description}>Инженер, которого позвало правое полушарие</div>
      </div>
      <div className={styles.content}>
        <div className={styles.top}>
          <motion.div
            initial={{ x: 0 }}
            whileInView={{ x: [0, -5, 5, -3, 3, -2, 2, 0] }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              ease: 'easeInOut',
              delay: 1,
            }}
            className={styles.exp}
          >
            8+ <br /> ЛЕТ ОПЫТА
          </motion.div>
          <motion.div
            initial={{ x: 0 }}
            whileInView={{ x: [0, -5, 5, -3, 3, -2, 2, 0] }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              ease: 'easeInOut',
              delay: 1.5,
            }}
            className={styles.exp}
          >
            200+ <br /> СЧАСТЛИВЫХ СОБЫТИЙ
          </motion.div>
          <motion.div
            initial={{ x: 0 }}
            whileInView={{ x: [0, -5, 5, -3, 3, -2, 2, 0] }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.6,
              ease: 'easeInOut',
              delay: 2,
            }}
            className={styles.exp}
          >
            100% <br /> ОТДАЧИ И ЭНЕРГИИ
          </motion.div>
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

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 3, ease: 'easeOut' }}
        className={styles.photo}
      >
        <picture>
          <source srcSet="/images/about.avif" type="image/avif" />
          <source srcSet="/images/about.webp" type="image/webp" />

          <img
            src="/images/about.png"
            width={900}
            height={1350}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </picture>
      </motion.div>
    </div>
  );
};
