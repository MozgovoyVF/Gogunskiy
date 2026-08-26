import { motion } from 'motion/react';
import styles from './Event.module.scss';
import { lazy, Suspense, useState } from 'react';

const BookingModal = lazy(() =>
  import('../BookingModal/BookingModal').then((module) => ({
    default: module.BookingModal,
  }))
);

export const Event = () => {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  return (
    <div className={styles.event}>
      <div className={styles.block}>
        <div className={styles.title}>МЕРОПРИЯТИЯ</div>
        <div className={styles.description}>Какие события я провожу</div>
        <div className={styles.content}>
          <motion.div
            initial={{
              x: -300,
              opacity: 0,
              filter: 'blur(16px)',
            }}
            whileInView={{
              x: 0,
              opacity: 1,
              filter: 'blur(0px)',
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.4,
              ease: 'easeOut',
            }}
            className={styles.item}
          >
            <div className={styles.iconBox}>
              <img
                src={'/svg/rings.svg'}
                width={35}
                height={35}
                alt="Rings"
                className={styles.icon}
              />
            </div>
            <div className={styles.text}>
              <div className={styles.subTitle}>Свадьбы</div>
              <div className={styles.subDescription}>
                ТЕПЛАЯ ИСТОРИЯ ДВУХ ЛЮДЕЙ - БЕЗ ШАБЛОННЫХ КОНКУРСОВ И ЗАЕЗЖЕННЫХ СЦЕНАРИЕВ. ТОЛЬКО
                ВЫ, ВАШИ ГОСТИ И НАСТОЯЩИЕ ЭМОЦИИ
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              x: 300,
              opacity: 0,
              filter: 'blur(16px)',
            }}
            whileInView={{
              x: 0,
              opacity: 1,
              filter: 'blur(0px)',
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.4,
              ease: 'easeOut',
              delay: 0.5,
            }}
            className={styles.item}
          >
            <div className={styles.iconBox}>
              <img src={'/svg/bag.svg'} width={30} height={30} alt="Bag" className={styles.icon} />
            </div>
            <div className={styles.text}>
              <div className={styles.subTitle}>Корпоративы</div>
              <div className={styles.subDescription}>
                РАБОТАЮ С КОМПАНИЯМИ, ЧЬИ ИМЕНА ЗНАЮТ ВСЕ. УМЕЮ СОБРАТЬ ЗАЛ И ЗАРЯДИТЬ КОМАНДУ -
                НЕВАЖНО, 30 ЧЕЛОВЕК ИЛИ 300
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              x: -300,
              opacity: 0,
              filter: 'blur(16px)',
            }}
            whileInView={{
              x: 0,
              opacity: 1,
              filter: 'blur(0px)',
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.4,
              ease: 'easeOut',
              delay: 1,
            }}
            className={styles.item}
          >
            <div className={styles.iconBox}>
              <img
                src={'/svg/cake.svg'}
                width={35}
                height={35}
                alt="Cake"
                className={styles.icon}
              />
            </div>
            <div className={styles.text}>
              <div className={styles.subTitle}>Юбилеи</div>
              <div className={styles.subDescription}>
                ПРАЗДНИК С ХАРАКТЕРОМ ИМЕНИННИКА. КАЖДАЯ ДЕТАЛЬ - ПРО ЧЕЛОВЕКА, КОТОРОМУ СЕГОДНЯ
                ПОСВЯЩЕН ЭТОТ ВЕЧЕР
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              x: 300,
              opacity: 0,
              filter: 'blur(16px)',
            }}
            whileInView={{
              x: 0,
              opacity: 1,
              filter: 'blur(0px)',
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.4,
              ease: 'easeOut',
              delay: 1.5,
            }}
            className={styles.item}
          >
            <div className={styles.iconBox}>
              <img
                src={'/svg/dummy.svg'}
                width={32}
                height={32}
                alt="Dummy"
                className={styles.icon}
              />
            </div>
            <div className={styles.text}>
              <div className={styles.subTitle}>Гендер - Пати</div>
              <div className={styles.subDescription}>
                ЯРКОЕ И ТРОГАТЕЛЬНОЕ РАСКРЫТИЕ ГЛАВНОЙ ИНТРИГИ. МОМЕНТ, КОТОРЫЙ ЗАПОМНЯТ ВСЕ ГОСТИ
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              x: -300,
              opacity: 0,
              filter: 'blur(16px)',
            }}
            whileInView={{
              x: 0,
              opacity: 1,
              filter: 'blur(0px)',
            }}
            viewport={{ once: true }}
            transition={{
              duration: 1.4,
              ease: 'easeOut',
              delay: 2,
            }}
            className={styles.item}
          >
            <div className={styles.iconBox}>
              <img
                src={'/svg/student.svg'}
                width={40}
                height={40}
                alt="Student"
                className={styles.icon}
              />
            </div>
            <div className={styles.text}>
              <div className={styles.subTitle}>Выпускные (ВУЗы)</div>
              <div className={styles.subDescription}>
                ФИНАЛ ВАЖНОЙ ГЛАВЫ. ДЕЛАЯ ТАК, ЧТОБЫ ЭТОТ ВЕЧЕР СТАЛ ОДНИМ ИЗ САМЫХ ЯРКИХ
                ВОСПОМИНАНИЙ СТУДЕНЧЕСКИХ ЛЕТ
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <button className={styles.button} type="button" onClick={() => setIsBookingModalOpen(true)}>
        <motion.span
          whileInView={{ scale: [1, 1.13, 1] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: 1.5,
            ease: 'easeInOut',
            delay: 2,
          }}
          className={styles.buttonText}
        >
          Забронировать видеосозвон
        </motion.span>
        <img src={'/svg/arrow.svg'} alt="arrow" className={styles.arrow} />
      </button>
      <Suspense fallback={null}>
        <BookingModal isOpen={isBookingModalOpen} onClose={() => setIsBookingModalOpen(false)} />
      </Suspense>
      <div className={styles.photo}>
        <picture>
          <source srcSet="/images/event.avif" type="image/avif" />
          <source srcSet="/images/event.webp" type="image/webp" />

          <img
            src="/images/event.png"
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
