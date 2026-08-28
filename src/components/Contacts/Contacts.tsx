import { motion } from 'motion/react';
import styles from './Contacts.module.scss';

export const Contacts = () => {
  return (
    <div className={styles.contacts}>
      <div className={styles.block}>
        <div className={styles.top}>
          <div className={styles.title}>КОНТАКТЫ</div>
          <div className={styles.description}>Расскажите мне про ваш праздник</div>
        </div>
        <div className={styles.buttons}>
          <motion.a
            initial={{
              y: -100,
              opacity: 0,
              filter: 'blur(16px)',
            }}
            whileInView={{
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: 'easeOut',
              delay: 0,
            }}
            className={styles.button}
            href="https://instagram.com/konechno_vasiaa"
            target="_blank"
            rel="noopener noreferrer"
          >
            ЗАПРЕЩЕННАЯ СЕТЬ *
          </motion.a>
          <motion.a
            initial={{
              y: -100,
              opacity: 0,
              filter: 'blur(16px)',
            }}
            whileInView={{
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: 'easeOut',
              delay: 0.5,
            }}
            className={styles.button}
            href="https://t.me/Konechno_vasiaa"
            target="_blank"
            rel="noopener noreferrer"
          >
            ТЕЛЕГРАМ
          </motion.a>
          <motion.a
            initial={{
              y: -100,
              opacity: 0,
              filter: 'blur(16px)',
            }}
            whileInView={{
              y: 0,
              opacity: 1,
              filter: 'blur(0px)',
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1,
              ease: 'easeOut',
              delay: 1,
            }}
            className={styles.button}
            href="tel:+79992113487"
          >
            ПОЗВОНИТЬ
          </motion.a>
        </div>
      </div>
      <div className={styles.photo}>
        <picture>
          <source srcSet="/images/contacts.avif" type="image/avif" />
          <source srcSet="/images/contacts.webp" type="image/webp" />

          <img
            src="/images/contacts.png"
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
