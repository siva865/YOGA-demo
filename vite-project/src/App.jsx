import React from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Classes from './Classes';
import About from './About';
import Testimonials from './Testiminals';
import Footer from './Footer';

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <Classes />
      <About />
      <Testimonials />
      <Footer />
    </div>
  );
}

export default App;