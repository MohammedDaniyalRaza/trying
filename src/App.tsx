import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CustomCursor } from './components/CustomCursor';
import { Hero3D } from './components/Hero3D';
import { Navbar } from './components/Navbar';
import { Services } from './components/sections/Services';
import { FeaturedWork } from './components/sections/FeaturedWork';
import { About } from './components/sections/About';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/Footer';
import { Button } from './components/ui/Button';
import './styles/cursor.css';

function App() {
  return (
    <div className="bg-black text-white">
      <CustomCursor />
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-screen" id="home">
        <div className="absolute inset-0">
          <Hero3D />
        </div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl md:text-8xl font-bold mb-6"
            >
              Since Aura
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl md:text-2xl text-gray-300 mb-8"
            >
              Crafting Digital Excellence
            </motion.p>
            <Button className="mx-auto">
              Get Started <ArrowRight className="ml-2" />
            </Button>
          </div>
        </div>
      </section>

      <Services />
      <FeaturedWork />
      <About />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;