import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { Landing, ArtNouveau, ArtDeco, Mackintosh, Seventies, Eighties, Nineties, Futurism } from './pages'
import Navigation from './components/Navigation';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Landing />} />
        <Route path="/nouveau" element={<ArtNouveau />} />
        <Route path="/deco" element={<ArtDeco />} />
        <Route path="/mackintosh" element={<Mackintosh />} />
        <Route path="/70s" element={<Seventies />} />
        <Route path="/80s" element={<Eighties />} />
        <Route path="/90s" element={<Nineties />} />
        <Route path="/futurism" element={<Futurism />} />
      </Routes>
    </AnimatePresence>
  );
}


function App() {
  return (
    <Router>
      <Navigation />
      <AnimatedRoutes />
    </Router>
  )
}

export default App
