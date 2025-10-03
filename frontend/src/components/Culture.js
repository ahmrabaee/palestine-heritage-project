import React from 'react';
import { motion } from 'framer-motion';

const Culture = () => {
  const items = [
    { title: 'Cuisine', desc: 'Hummus, falafel, tabbouleh, maqluba' },
    { title: 'Music', desc: 'Dabke, traditional songs, modern artists' },
    { title: 'Traditional Dress', desc: 'Thob, keffiyeh, embroidery' },
  ];

  return (
    <div className="py-10 bg-palestine-black text-palestine-white">
      <h2 className="text-3xl font-bold text-center mb-8">Cultural Heritage</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 px-10">
        {items.map((item, index) => (
          <motion.div
            key={index}
            className="bg-palestine-white text-palestine-black p-6 rounded-lg shadow-lg"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.2 }}
          >
            <h3 className="text-xl font-semibold">{item.title}</h3>
            <p>{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Culture;