import { motion } from 'motion/react';
import { blurReveal } from '../../animations/presets';
import { SectionPhoto } from '../ui/SectionPhoto';
import styles from './Contacts.module.scss';

/** Кнопки связи — выезжают сверху по очереди. */
const CONTACT_LINKS = [
  {
    label: 'ЗАПРЕЩЕННАЯ СЕТЬ *',
    href: 'https://instagram.com/konechno_vasiaa',
    external: true,
  },
  { label: 'ТЕЛЕГРАМ', href: 'https://t.me/Konechno_vasiaa', external: true },
  { label: 'ПОЗВОНИТЬ', href: 'tel:+79992113487', external: false },
].map((link, index) => ({
  ...link,
  reveal: blurReveal({ axis: 'y', from: -100, duration: 1, delay: index * 0.5 }),
}));

export const Contacts = () => {
  return (
    <div className={styles.contacts}>
      <div className={styles.block}>
        <div className={styles.top}>
          <div className={styles.title}>КОНТАКТЫ</div>
          <div className={styles.description}>Расскажите мне про ваш праздник</div>
        </div>
        <div className={styles.buttons}>
          {CONTACT_LINKS.map(({ label, href, external, reveal }) => (
            <motion.a
              key={href}
              {...reveal}
              className={styles.button}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
            >
              {label}
            </motion.a>
          ))}
        </div>
      </div>

      <SectionPhoto className={styles.photo} src="/images/contacts.png" />
    </div>
  );
};
