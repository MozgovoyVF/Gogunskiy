import { motion, type MotionProps } from 'motion/react';
import { Picture } from './Picture';

/** Все фоновые фото секций сняты в одном соотношении сторон. */
const PHOTO_WIDTH = 900;
const PHOTO_HEIGHT = 1350;

const EXTENSION_REGEX = /\.[^./]+$/;

const withExtension = (src: string, extension: string) => src.replace(EXTENSION_REGEX, extension);

type SectionPhotoProps = {
  /** Класс слоя из модуля секции (styles.photo). */
  className: string;
  /** Путь к растровому фолбэку; avif/webp выводятся из него по имени файла. */
  src: string;
  /** Фото первого экрана грузим сразу и с высоким приоритетом. */
  priority?: boolean;
  /** Пресет появления; без него слой рендерится обычным <div>. */
  reveal?: Pick<MotionProps, 'initial' | 'whileInView' | 'viewport' | 'transition'>;
};

/**
 * Фоновое фото секции: слой во всю её площадь, под затемняющим градиентом.
 * Картинка декоративная, поэтому alt пустой.
 */
export const SectionPhoto = ({ className, src, priority = false, reveal }: SectionPhotoProps) => {
  const picture = (
    <Picture
      src={src}
      avif={withExtension(src, '.avif')}
      webp={withExtension(src, '.webp')}
      width={PHOTO_WIDTH}
      height={PHOTO_HEIGHT}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
    />
  );

  if (!reveal) {
    return <div className={className}>{picture}</div>;
  }

  return (
    <motion.div {...reveal} className={className}>
      {picture}
    </motion.div>
  );
};
