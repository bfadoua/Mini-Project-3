import { Routes, Route } from 'react-router-dom';
import Slides from '../views/Slides';
import Gallery from '../views/Gallery';
import About from '../views/About';
import Contact from '../views/Contact';

function AppRoutes() {
  return (
      <Routes>
        <Route path="/" element={<Slides />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
  );
}

export default AppRoutes;
