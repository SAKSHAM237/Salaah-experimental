import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home.js';
import MasonryGallery from './pages/MasonryGallery';
import Opportunity from './pages/Opportunity';
import ContactUs from './pages/ContactUs';
import Faq from './pages/Faq';
import Team from './pages/Team/Team'

import SinglePost from "./pages/SinglePost.js";
import PageNotFound from "./pages/PageNotFound.jsx";

import Hackathon from "./components/hackathon/Hackathon"
import Hackathon_Page from "./components/hackathon/Hackathon_Page"
import Updates from "./components/Updates.js";
import Events from "./pages/Events/Events.jsx";
import SalaahIntro from "./intro/salaah-intro/SalaahIntro.jsx";


function App() {
  const [isHome] = useState(() => window.location.pathname === "/");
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

  return (
    <div className="App">
      {showIntro && (
        <SalaahIntro
          onDone={() => setShowIntro(false)}
          endFrame={isHome ? 210 : 156}
          zoomPerFrame={isHome ? 0.00052 : 0.00068}
        />
      )}
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/*' element={<PageNotFound />} />
          <Route path='/gallery' element={<MasonryGallery />} />
          <Route path='/team' element={<Team />} />
          <Route path='/opportunities' element={<Opportunity />} />
          <Route path='/contact' element={<ContactUs />} />
          <Route path='/faq' element={<Faq />} />
          <Route path='/company/:slug' element={<SinglePost />} />
          <Route path='/defence/:slug' element={<SinglePost />} />
          <Route path='/hr/:slug' element={<SinglePost />} />
          <Route path='/startup/:slug' element={<SinglePost />} />
          <Route path='/culture/:slug' element={<SinglePost />} />
          <Route path='/hackathon' element={<Hackathon />} />
          <Route path='/updates' element={<Updates />} />
          <Route path='/hackathon/:id' element={<Hackathon_Page />} />
          <Route path='/events' element={<Events />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
