import { lazy, Suspense, useState } from 'react';
import styles from './Hero.module.scss';
import { motion } from 'motion/react';

const BookingModal = lazy(() =>
  import('../BookingModal/BookingModal').then((module) => ({
    default: module.BookingModal,
  }))
);

export const Hero = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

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

      <div className={styles.photo}>
        <picture>
          <source srcSet="/images/hero.avif" type="image/avif" />
          <source srcSet="/images/hero.webp" type="image/webp" />

          <img
            src="/images/hero.png"
            width={900}
            height={1350}
            alt=""
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </picture>
      </div>

      <div className={styles.bottom}>
        <div className={styles.info}>
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 0.5 }}
            className={styles.infoTop}
          >
            События проходят.
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: 'easeOut', delay: 1.5 }}
            className={styles.infoBottom}
          >
            Эмоции остаются.
          </motion.div>
        </div>

        <button className={styles.button} type="button" onClick={() => setIsBookingModalOpen(true)}>
          <motion.span
            animate={{ scale: [1, 1.13, 1] }}
            transition={{
              duration: 0.8,
              repeat: Infinity,
              repeatDelay: 1.5, 
              ease: 'easeInOut',
              delay: 2
            }}
            className={styles.buttonText}
          >
            Забронировать видеосозвон
          </motion.span>
          <img src={'/svg/arrow.svg'} alt="arrow" className={styles.arrow} />
        </button>
      </div>

      <Suspense fallback={null}>
        <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      </Suspense>
    </div>
  );
};
