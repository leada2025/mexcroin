// src/components/About.jsx
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import React from 'react'
const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const features = [
    {
      title: "Superior Bioavailability",
      description: "Advanced formulation ensures optimal absorption and consistent therapeutic effects.",
      icon: "🧬",
      color: "from-teal-500 to-teal-600"
    },
    {
      title: "Reduced Side Effect Profile",
      description: "Specially designed to minimize common adverse effects while maintaining efficacy.",
      icon: "❤️",
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Cardiac Protection",
      description: "Provides reliable management of ventricular arrhythmias with proven clinical outcomes.",
      icon: "🛡️",
      color: "from-blue-500 to-teal-500"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <section id="about" className="py-20 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Mexcroin™
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mexiletine 150 mg Capsules - A trusted solution for cardiac arrhythmia management
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg card-hover border border-gray-100"
            >
              <motion.div 
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-2xl mb-6 mx-auto`}
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {feature.icon}
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* 3D Visual Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-teal-50 to-purple-50 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-800 mb-6">
                Advanced Cardiac Therapy
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Mexcroin™ (Mexiletine 150 mg) represents a significant advancement in the 
                management of ventricular arrhythmias. Our specialized formulation ensures 
                precise dosing and reliable therapeutic outcomes.
              </p>
              <ul className="space-y-3">
                {[
                  "Stabilizes cardiac electrical activity",
                  "Reduces arrhythmia frequency",
                  "Improves quality of life",
                  "Well-tolerated formulation"
                ].map((item, index) => (
                  <motion.li 
                    key={item}
                    className="flex items-center text-gray-700"
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                  >
                    <div className="w-2 h-2 bg-teal-500 rounded-full mr-3"></div>
                    {item}
                  </motion.li>
                ))}
              </ul>
            </div>
            <motion.div
              className="relative"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
                <div className="w-full h-64 bg-gradient-to-br from-teal-400/20 to-purple-400/20 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-8 bg-gradient-to-r from-teal-500 to-purple-500 rounded-full mx-auto mb-4"></div>
                    <div className="text-sm text-gray-600">Capsule Visualization</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;