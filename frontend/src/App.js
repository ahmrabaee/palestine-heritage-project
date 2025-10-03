import React from 'react';
import { motion } from 'framer-motion';
import Map from './components/Map';
import Timeline from './components/Timeline';
import Culture from './components/Culture';
import OliveTrees from './components/OliveTrees';

function App() {
  return (
    <div className="min-h-screen">
      <motion.header
        className="text-center py-10 bg-gradient-to-r from-palestine-red via-palestine-white to-palestine-black text-palestine-white"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1 className="text-5xl font-bold">🇵🇸 Palestine Heritage</h1>
        <p className="text-xl mt-4">Discover the rich history and culture of Palestine</p>
      </motion.header>

      <motion.section
        className="px-10 py-10 bg-palestine-white"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
      >
        <h2 className="text-3xl font-bold text-center mb-8 text-palestine-black">Interactive Map</h2>
        <Map />
      </motion.section>

      <Timeline />

      <Culture />

      <OliveTrees />
    </div>
  );
}

export default App;
