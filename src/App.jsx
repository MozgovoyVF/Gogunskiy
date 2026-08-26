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
import { useFixedVh } from './hooks/useFixedVh';

function App() {
  useFixedVh();

  return (
    <MotionConfig reducedMotion="user">
      <div>
        <Hero />
        <About />
        <Info />
        <Scream />
        <History />
        <Event />
        <Preparation />
        <Feedback />
        <Contacts />
      </div>
    </MotionConfig>
  );
}

export default App;
