import styles from './Feedback.module.scss';
import { SectionPhoto } from '../ui/SectionPhoto';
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

      <SectionPhoto className={styles.photo} src="/images/feedback.png" />
    </div>
  );
};
