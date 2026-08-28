import { motion } from 'motion/react';
import { blurReveal } from '../../animations/presets';
import { CtaButton } from '../ui/CtaButton';
import { SectionPhoto } from '../ui/SectionPhoto';
import styles from './Event.module.scss';

/** Карточки мероприятий: въезжают по очереди, попеременно слева и справа. */
const EVENT_ITEMS = [
  {
    icon: '/svg/rings.svg',
    iconSize: 35,
    iconAlt: 'Rings',
    title: 'Свадьбы',
    description:
      'ТЕПЛАЯ ИСТОРИЯ ДВУХ ЛЮДЕЙ - БЕЗ ШАБЛОННЫХ КОНКУРСОВ И ЗАЕЗЖЕННЫХ СЦЕНАРИЕВ. ТОЛЬКО ВЫ, ВАШИ ГОСТИ И НАСТОЯЩИЕ ЭМОЦИИ',
  },
  {
    icon: '/svg/bag.svg',
    iconSize: 30,
    iconAlt: 'Bag',
    title: 'Корпоративы',
    description:
      'РАБОТАЮ С КОМПАНИЯМИ, ЧЬИ ИМЕНА ЗНАЮТ ВСЕ. УМЕЮ СОБРАТЬ ЗАЛ И ЗАРЯДИТЬ КОМАНДУ - НЕВАЖНО, 30 ЧЕЛОВЕК ИЛИ 300',
  },
  {
    icon: '/svg/cake.svg',
    iconSize: 35,
    iconAlt: 'Cake',
    title: 'Юбилеи',
    description:
      'ПРАЗДНИК С ХАРАКТЕРОМ ИМЕНИННИКА. КАЖДАЯ ДЕТАЛЬ - ПРО ЧЕЛОВЕКА, КОТОРОМУ СЕГОДНЯ ПОСВЯЩЕН ЭТОТ ВЕЧЕР',
  },
  {
    icon: '/svg/dummy.svg',
    iconSize: 32,
    iconAlt: 'Dummy',
    title: 'Гендер - Пати',
    description:
      'ЯРКОЕ И ТРОГАТЕЛЬНОЕ РАСКРЫТИЕ ГЛАВНОЙ ИНТРИГИ. МОМЕНТ, КОТОРЫЙ ЗАПОМНЯТ ВСЕ ГОСТИ',
  },
  {
    icon: '/svg/student.svg',
    iconSize: 40,
    iconAlt: 'Student',
    title: 'Выпускные (ВУЗы)',
    description:
      'ФИНАЛ ВАЖНОЙ ГЛАВЫ. ДЕЛАЯ ТАК, ЧТОБЫ ЭТОТ ВЕЧЕР СТАЛ ОДНИМ ИЗ САМЫХ ЯРКИХ ВОСПОМИНАНИЙ СТУДЕНЧЕСКИХ ЛЕТ',
  },
].map((item, index) => ({
  ...item,
  reveal: blurReveal({ from: index % 2 === 0 ? -300 : 300, delay: index * 0.5 }),
}));

type EventProps = {
  onBookingClick: () => void;
};

export const Event = ({ onBookingClick }: EventProps) => {
  return (
    <div className={styles.event}>
      <div className={styles.block}>
        <div className={styles.title}>МЕРОПРИЯТИЯ</div>
        <div className={styles.description}>Какие события я провожу</div>
        <div className={styles.content}>
          {EVENT_ITEMS.map(({ icon, iconSize, iconAlt, title, description, reveal }) => (
            <motion.div key={title} {...reveal} className={styles.item}>
              <div className={styles.iconBox}>
                <img
                  src={icon}
                  width={iconSize}
                  height={iconSize}
                  alt={iconAlt}
                  className={styles.icon}
                />
              </div>
              <div className={styles.text}>
                <div className={styles.subTitle}>{title}</div>
                <div className={styles.subDescription}>{description}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <CtaButton
        label="Забронировать видеосозвон"
        onClick={onBookingClick}
        className={styles.button}
        pulseOn="view"
      />

      <SectionPhoto className={styles.photo} src="/images/event.png" />
    </div>
  );
};
