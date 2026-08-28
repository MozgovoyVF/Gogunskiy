type PictureProps = {
  /** Фолбэк для браузеров без поддержки avif/webp. */
  src: string;
  avif?: string;
  webp?: string;
  alt?: string;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
  fetchPriority?: 'high' | 'low' | 'auto';
  draggable?: boolean;
  /** Класс на <img>. */
  className?: string;
  /** Класс на самом <picture>. */
  pictureClassName?: string;
};

/**
 * <picture> с avif/webp-источниками и растровым фолбэком.
 * Источники необязательные: слайдер отдаёт их не для всех картинок.
 */
export const Picture = ({
  src,
  avif,
  webp,
  alt = '',
  width,
  height,
  loading,
  fetchPriority,
  draggable,
  className,
  pictureClassName,
}: PictureProps) => (
  <picture className={pictureClassName}>
    {avif && <source srcSet={avif} type="image/avif" />}
    {webp && <source srcSet={webp} type="image/webp" />}

    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      loading={loading}
      fetchPriority={fetchPriority}
      decoding="async"
      className={className}
      draggable={draggable}
    />
  </picture>
);
