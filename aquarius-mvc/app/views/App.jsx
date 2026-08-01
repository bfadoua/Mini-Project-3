import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import Home from '../views/Home.jsx';
import AppRoutes from '../routes/AppRoutes.jsx';
import '../../public/css/index.css';

function App() {
  return (
    <BrowserRouter>
      <Home />
      <AppRoutes />
      {/*<Footer />*/}
    </BrowserRouter>
  );
}

export default App;


