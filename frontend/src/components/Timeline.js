import React from 'react';
import { motion } from 'framer-motion';

const Timeline = () => {
  const periods = [
    { era: 'Ancient', time: 'Before 7th century', desc: 'Canaanites, Philistines, Israelites, Romans' },
    { era: 'Islamic', time: '7th-20th century', desc: 'Umayyads, Abbasids, Crusaders, Mamluks, Ottomans' },
    { era: 'Modern', time: '20th century-present', desc: 'British Mandate, 1948 Nakba, Occupation' },
  ];

  return (
    <div className="py-10 bg-palestine-white">
      <h2 className="text-3xl font-bold text-center mb-8 text-palestine-black">Historical Timeline</h2>
      <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 px-10">
        {periods.map((period, index) => (
          <motion.div
            key={index}
            className="bg-palestine-green text-palestine-white p-6 rounded-lg shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
          >
            <h3 className="text-xl font-semibold">{period.era}</h3>
            <p>{period.time}</p>
            <p>{period.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;