import { useEffect } from 'react';

export function useFixedVh() {
  useEffect(() => {
    // Фиксируем высоту ОДИН раз при маунте.
    // window.innerHeight на момент первого рендера — самое стабильное значение.
    const setVh = () => {
      const vh = window.innerHeight * 0.01;
      document.documentElement.style.setProperty('--vh', `${vh}px`);
    };

    setVh();

    // Обновляем ТОЛЬКО при реальном ресайзе (поворот экрана),
    // а не при скролле, который дёргает адресную строку.
    // Для этого отслеживаем изменение ШИРИНЫ — она не меняется при скролле.
    let lastWidth = window.innerWidth;

    const onResize = () => {
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        setVh();
      }
    };

    window.addEventListener('resize', onResize);
    // orientationchange — для старых WebView
    window.addEventListener('orientationchange', () => {
      setTimeout(setVh, 150);
    });

    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);
}
