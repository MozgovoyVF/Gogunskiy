import { ReactNode, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Accordion.module.scss';

interface Item {
  title: string;
  content: ReactNode;
}

const PlusIcon = ({ open }: { open: boolean }) => (
  <motion.svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    initial={false}
    animate={{ rotate: open ? 45 : 0 }}
    transition={{ duration: 0.3 }}
  >
    <line x1="16" y1="6" x2="16" y2="26" stroke="#fff" strokeWidth="1" />
    <line x1="6" y1="16" x2="26" y2="16" stroke="#fff" strokeWidth="1" />
  </motion.svg>
);

export const Accordion = ({ items }: { items: Item[] }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className={styles.accordion}>
      {items.map(({ title, content }, idx) => (
        <motion.div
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
            duration: 1.4,
            ease: 'easeOut',
            delay: idx * 0.4,
          }}
          key={idx}
          className={styles.item}
        >
          {/* {idx !== 0 && <div className={styles.divider} />} */}
          <div
            className={styles.header}
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            tabIndex={0}
            role="button"
            aria-expanded={openIndex === idx}
            aria-controls={`content-${idx}`}
          >
            <div className={styles.iconBox}>
              <PlusIcon open={openIndex === idx} />
            </div>
            <div className={styles.titleBox}>{title}</div>
          </div>
          <AnimatePresence initial={false}>
            {openIndex === idx && (
              <motion.div
                className={styles.contentWrapper}
                id={`content-${idx}`}
                initial="collapsed"
                animate="open"
                exit="collapsed"
                variants={{
                  open: { height: 'auto', opacity: 1 },
                  collapsed: { height: 0, opacity: 0 },
                }}
                transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              >
                <div className={styles.content}>{content}</div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}
    </div>
  );
};
