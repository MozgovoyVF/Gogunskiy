import styles from './Feedback.module.scss';
import { Slider } from './Slider/Slider';

/*
  Номера файлов скриншотов отзывов в /public/images/feedback.
  Третий отзыв намеренно показывается дважды — пятого скриншота пока нет.
*/
const FEEDBACK_FILE_NUMBERS = [1, 2, 3, 4, 3];

const slides = FEEDBACK_FILE_NUMBERS.map((fileNumber, index) => ({
  id: index + 1,
  avif: `/images/feedback/feedback${fileNumber}.avif`,
  webp: `/images/feedback/feedback${fileNumber}.webp`,
  src: `/images/feedback/feedback${fileNumber}.PNG`,
  alt: `Отзыв ${index + 1}`,
}));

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
