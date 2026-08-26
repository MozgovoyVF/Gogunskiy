import styles from './Feedback.module.scss';
import { Slider } from './Slider/Slider';

const slides = [
  {
    id: 1,
    src: '/images/feedback/feedback1.avif',
    alt: 'Отзыв 1',
  },
  {
    id: 2,
    src: '/images/feedback/feedback2.avif',
    alt: 'Отзыв 2',
  },
  {
    id: 3,
    src: '/images/feedback/feedback3.avif',
    alt: 'Отзыв 3',
  },
  {
    id: 4,
    src: '/images/feedback/feedback4.avif',
    alt: 'Отзыв 4',
  },
  {
    id: 5,
    src: '/images/feedback/feedback3.avif',
    alt: 'Отзыв 5',
  },
];

export const Feedback = () => {
  return (
    <div className={styles.feedback}>
      <div className={styles.block}>
        <div className={styles.title}>ОТЗЫВЫ</div>
        <div className={styles.description}>Что говорят после праздника</div>
      </div>

      <Slider slides={slides} />

      <div className={styles.photo}>
        <picture>
          <source srcSet="/images/feedback.avif" type="image/avif" />
          <source srcSet="/images/feedback.webp" type="image/webp" />

          <img
            src="/images/feedback.png"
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
