import { useState } from 'react';
import TopBar from './components/sections/TopBar';
import Header from './components/sections/Header';
import Hero from './components/sections/Hero';
import Formations from './components/sections/Formations';
import ResultsBoutiqueWhy from './components/sections/ResultsBoutiqueWhy';
import PromoBanner from './components/sections/PromoBanner';
import InstagramStrip from './components/sections/InstagramStrip';
import Footer from './components/sections/Footer';

function App() {
  const [topBarVisible, setTopBarVisible] = useState(true);

  return (
    <div className="min-h-screen">
      <TopBar isVisible={topBarVisible} onClose={() => setTopBarVisible(false)} />
      <Header topBarVisible={topBarVisible} />
      <main>
        <Hero />
        <Formations />
        <ResultsBoutiqueWhy />
        <PromoBanner />
        <InstagramStrip />
      </main>
      <Footer />
    </div>
  );
}

export default App;
