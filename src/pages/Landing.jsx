import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Landing/Hero';
import About from '../components/Landing/About';
import Pricing from '../components/Landing/Pricing';
import FAQ from '../components/Landing/FAQ';
import Footer from '../components/Landing/Footer';

const Landing = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <About />
      <Pricing />
      <FAQ />
      <Footer />
    </div>
  );
};

export default Landing;

