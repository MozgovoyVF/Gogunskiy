import { lazy, Suspense, useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Hero } from './components/Hero/Hero';
import { About } from './components/About/About';
import { Info } from './components/Info/Info';
import { Scream } from './components/Scream/Scream';
import { History } from './components/History/History';
import { Event } from './components/Event/Event';
import { Preparation } from './components/Preparation/Preparation';
import { Feedback } from './components/Feedback/Feedback';
import { Contacts } from './components/Contacts/Contacts';
import { Footer } from './components/Footer/Footer';
import { useFixedVh } from './hooks/useFixedVh';

const BookingModal = lazy(() =>
  import('./components/BookingModal/BookingModal').then((module) => ({
    default: module.BookingModal,
  }))
);

function App() {
  useFixedVh();

  const [isBookingOpen, setIsBookingOpen] = useState(false);
  // Модалку монтируем только после первого клика, но потом уже не размонтируем —
  // иначе AnimatePresence не успевает проиграть анимацию закрытия.
  const [isBookingMounted, setIsBookingMounted] = useState(false);

  const openBooking = useCallback(() => {
    setIsBookingMounted(true);
    setIsBookingOpen(true);
  }, []);

  const closeBooking = useCallback(() => setIsBookingOpen(false), []);

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <Hero onBookingClick={openBooking} />
        <About />
        <Info />
        <Scream />
        <History />
        <Event onBookingClick={openBooking} />
        <Preparation />
        <Feedback />
        <Contacts />
        <Footer />
      </div>

      {isBookingMounted && (
        <Suspense fallback={null}>
          <BookingModal isOpen={isBookingOpen} onClose={closeBooking} />
        </Suspense>
      )}
    </MotionConfig>
  );
}

export default App;
