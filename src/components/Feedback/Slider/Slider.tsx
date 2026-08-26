import React, { useState, useCallback, useRef, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import type { Swiper as SwiperType } from 'swiper';
import 'swiper/css';
import styles from './Slider.module.scss';
import { useLockBodyScroll } from '../../../hooks/useLockBodyScroll';

type Slide = {
  id: number | string;
  /** Фолбэк для браузеров без поддержки avif/webp. */
  src: string;
  avif?: string;
  webp?: string;
  alt?: string;
};

type SliderProps = {
  slides: Slide[];
};

const ArrowIcon: React.FC<{ direction: 'left' | 'right' }> = ({ direction }) => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 28 28"
    fill="none"
    aria-hidden="true"
    className={styles.arrowSvg}
  >
    <polygon
      points={direction === 'left' ? '20,6 8,14 20,22' : '8,6 20,14 8,22'}
      fill="currentColor"
    />
  </svg>
);

export const Slider: React.FC<SliderProps> = ({ slides }) => {
  const [fullscreen, setFullscreen] = useState(false);
  const [fullscreenIndex, setFullscreenIndex] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  useLockBodyScroll(fullscreen);

  const fullscreenSwiperRef = useRef<SwiperType | null>(null);
  const mainSwiperRef = useRef<SwiperType | null>(null);

  const MIN_LOOP_SLIDES = 5;
  const canLoop = slides.length >= 3;

  const loopSlides = React.useMemo(() => {
    if (!canLoop || slides.length >= MIN_LOOP_SLIDES) return slides;
    const result = [...slides];
    while (result.length < MIN_LOOP_SLIDES) {
      result.push(...slides.map((s) => ({ ...s, id: `${s.id}-dup-${result.length}` })));
    }
    return result.slice(0, Math.max(MIN_LOOP_SLIDES, slides.length));
  }, [slides, canLoop]);

  const openFullscreen = useCallback(() => {
    const realIndex = mainSwiperRef.current?.realIndex ?? 0;
    const idx = realIndex % slides.length;

    setFullscreenIndex(idx);
    setIsClosing(false);
    setFullscreen(true);

    const img = new Image();
    // предзагрузка, не блокируем; avif — то, что реально увидит большинство браузеров
    img.src = slides[idx].avif ?? slides[idx].src;
  }, [slides]);

  const closeFullscreen = useCallback(() => {
    mainSwiperRef.current?.slideToLoop(fullscreenIndex, 0); // синхронизация при opacity=1
    setIsClosing(true);
    window.setTimeout(() => {
      setFullscreen(false);
      setIsClosing(false);
    }, 280);
  }, [fullscreenIndex]);

  const goPrev = useCallback(() => {
    fullscreenSwiperRef.current?.slidePrev();
  }, []);

  const goNext = useCallback(() => {
    fullscreenSwiperRef.current?.slideNext();
  }, []);

  useEffect(() => {
    if (!fullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeFullscreen();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fullscreen, closeFullscreen, goPrev, goNext]);

  if (!slides.length) return null;

  return (
    <>
      <div className={`${styles.sliderWrapper} ${fullscreen ? styles.noTransition : ''}`}>
        <Swiper
          slidesPerView={1.35}
          centeredSlides
          initialSlide={0}
          spaceBetween={12}
          loop={canLoop}
          speed={400}
          grabCursor
          longSwipes={false}
          shortSwipes
          threshold={15}
          touchEventsTarget="container"
          onSwiper={(swiper) => {
            mainSwiperRef.current = swiper;
          }}
          className={styles.slider}
          breakpoints={{
            320: { slidesPerView: 1.25, spaceBetween: 8 },
            400: { slidesPerView: 1.35, spaceBetween: 12 },
            520: { slidesPerView: 1.45, spaceBetween: 14 },
          }}
        >
          {loopSlides.map((slide) => (
            <SwiperSlide key={slide.id} className={styles.slide}>
              {({ isActive }) => (
                <div
                  className={styles.slideInner}
                  onClick={() => isActive && openFullscreen()}
                  onKeyDown={(e) => e.key === 'Enter' && isActive && openFullscreen()}
                  tabIndex={isActive ? 0 : -1}
                  role="button"
                  aria-label={slide.alt || ''}
                >
                  <picture>
                    {slide.avif && <source srcSet={slide.avif} type="image/avif" />}
                    {slide.webp && <source srcSet={slide.webp} type="image/webp" />}

                    <img
                      src={slide.src}
                      alt={slide.alt || ''}
                      loading="lazy"
                      decoding="async"
                      className={styles.slideImg}
                      draggable={false}
                    />
                  </picture>
                </div>
              )}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {fullscreen && (
        <div
          className={`${styles.fullscreenOverlay} ${isClosing ? styles.fullscreenClosing : ''}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeFullscreen();
          }}
        >
          {/* Fullscreen показывает только оригинальные слайды */}
          <Swiper
            initialSlide={fullscreenIndex}
            slidesPerView={1}
            loop={canLoop}
            speed={350}
            grabCursor
            longSwipes={false}
            shortSwipes
            threshold={15}
            onSwiper={(swiper) => {
              fullscreenSwiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => setFullscreenIndex(swiper.realIndex % slides.length)}
            className={styles.fullscreenSwiper}
          >
            {slides.map((slide) => (
              <SwiperSlide key={slide.id} className={styles.fullscreenSlide}>
                <picture className={styles.fullscreenPicture}>
                  {slide.avif && <source srcSet={slide.avif} type="image/avif" />}
                  {slide.webp && <source srcSet={slide.webp} type="image/webp" />}

                  <img
                    src={slide.src}
                    alt={slide.alt || ''}
                    decoding="async"
                    className={styles.fullscreenImg}
                    draggable={false}
                  />
                </picture>
              </SwiperSlide>
            ))}
          </Swiper>

          <button
            className={`${styles.arrowZone} ${styles.arrowLeft}`}
            onClick={goPrev}
            aria-label="Предыдущий слайд"
            type="button"
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            className={`${styles.arrowZone} ${styles.arrowRight}`}
            onClick={goNext}
            aria-label="Следующий слайд"
            type="button"
          >
            <ArrowIcon direction="right" />
          </button>

          <button
            className={styles.closeBtn}
            onClick={closeFullscreen}
            aria-label="Закрыть"
            type="button"
          >
            ×
          </button>
        </div>
      )}
    </>
  );
};
