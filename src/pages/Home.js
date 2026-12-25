import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar.jsx';
import Hero from '../components/Hero';
import Footer from '../components/Footer';
import About from '../components/About';
import GlassCards from '../components/GlassCards'
import Benefits from '../components/Benefits'
import Info from '../components/Info';
import Team from '../components/Team';
import HomeLast from '../components/HomeLast.jsx';
import Marquee from '../components/Marquee.jsx';
import SalaahIntro from '../intro/salaah-intro/SalaahIntro.jsx';



let hasPlayedIntro = false;

const Home = () => {

  const [isReturnVisit] = useState(() => hasPlayedIntro);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const prevRestoration = window.history.scrollRestoration;
    window.history.scrollRestoration = 'manual';
    try {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    } catch {
      window.scrollTo(0, 0);
    }
    return () => {
      window.history.scrollRestoration = prevRestoration;
    };
  }, []);

  const handleIntroDone = () => {
    hasPlayedIntro = true;
    setShowIntro(false);
  };
  
  return (
    <>
      {showIntro && (
        <SalaahIntro
          onDone={handleIntroDone}
          speed={isReturnVisit ? 1.5 : 1}
          sound={!isReturnVisit}
          skipSplash={isReturnVisit}
        />
      )}
      <Navbar />    
      <Hero />
      <About />
      {/* <Marquee /> */}
      <Team />
      <GlassCards />
      <Benefits />
      <Info />
      <HomeLast />
      <Footer />
    </>
  )
}

export default Home;