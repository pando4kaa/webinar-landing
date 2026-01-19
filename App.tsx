import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problems from './components/Problems';
import Program from './components/Program';
import Speakers from './components/Speakers';
import Audience from './components/Audience';
import Trust from './components/Trust';
import Bonus from './components/Bonus';
import FAQ from './components/FAQ';
import Registration from './components/Registration';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main>
        <Hero />
        <Problems />
        <Program />
        <Speakers />
        <Audience />
        <Trust />
        <Bonus />
        <FAQ />
        <Registration />
      </main>
      <Footer />
    </div>
  );
};

export default App;