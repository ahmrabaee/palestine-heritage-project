import React from 'react';
import { motion } from 'framer-motion';

const OliveTrees = () => {
  return (
    <div className="py-10 bg-palestine-green text-palestine-white">
      <h2 className="text-3xl font-bold text-center mb-8">Palestine & Olive Trees</h2>
      <div className="px-10">
        <motion.p
          className="text-lg mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          The sacred connection between Palestine and olive trees symbolizes peace, resilience, and heritage. Ancient olive groves, some trees over 1000 years old, dot the landscape.
        </motion.p>
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="bg-palestine-white text-palestine-black p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Ancient Groves</h3>
            <p>Some olive trees are over 1000 years old, witnesses to history.</p>
          </div>
          <div className="bg-palestine-white text-palestine-black p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Cultural Significance</h3>
            <p>Symbol of peace and resilience, family ceremonies during harvest.</p>
          </div>
          <div className="bg-palestine-white text-palestine-black p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Economic Importance</h3>
            <p>45% of agricultural land, vital for livelihoods.</p>
          </div>
          <div className="bg-palestine-white text-palestine-black p-6 rounded-lg">
            <h3 className="text-xl font-semibold mb-4">Interactive Map</h3>
            <p>Explore ancient olive groves locations.</p>
            {/* Placeholder for map */}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OliveTrees;