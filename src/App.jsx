import React from 'react';
import './App.css'
import Header from './Components/Header';
import Hero from './Components/Hero';
import About from './Components/About';
import WhyMedicine from './Components/WhyMedicine';
import HowToTake from './Components/HowToTake';

import Footer from './Components/Footer';
import FAQ from './Components/Faq';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <WhyMedicine />
      <HowToTake />
     <FAQ/>
      <Footer />
    </div>
  );
}

export default App;
