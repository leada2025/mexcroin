// src/components/WhyMedicine.jsx
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import React from 'react'
const WhyMedicine = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const advantages = [
    {
      icon: "⚡",
      title: "Rapid Onset",
      description: "Quick therapeutic action for immediate cardiac stability"
    },
    {
      icon: "🎯",
      title: "Precise Dosing",
      description: "150 mg optimized formulation for consistent results"
    },
    {
      icon: "💪",
      title: "Proven Efficacy",
      description: "Clinical studies demonstrate significant arrhythmia reduction"
    },
    {
      icon: "😊",
      title: "Better Tolerability",
      description: "Improved side effect profile compared to alternatives"
    },
    {
      icon: "🔄",
      title: "Sustained Effect",
      description: "Maintains therapeutic levels throughout dosing intervals"
    },
    {
      icon: "🛡️",
      title: "Cardiac Protection",
      description: "Comprehensive approach to ventricular arrhythmia management"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="why-medicine" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Why Choose Mexcroin™?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the advantages that make Mexcroin™ the preferred choice for 
            ventricular tachycardia management
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
        >
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              variants={itemVariants}
              className="group"
            >
              <div className="bg-gradient-to-br from-teal-50 to-teal-100/50 rounded-2xl p-6 shadow-lg card-hover border border-teal-100 h-full">
                <motion.div 
                  className="w-14 h-14 bg-gradient-to-br from-teal-500 to-teal-600 rounded-xl flex items-center justify-center text-2xl mb-4 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 5 }}
                >
                  {advantage.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {advantage.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {advantage.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-teal-500 to-purple-600 rounded-3xl p-8 text-white"
        >
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold mb-4">
              Clinical Excellence
            </h3>
            <p className="text-teal-100 text-lg">
              Backed by extensive research and patient outcomes
            </p>
          </div>
          
          <div className="grid md:grid-cols-4 gap-6 text-center">
            {[
              { value: "94%", label: "Patient Satisfaction" },
              { value: "72%", label: "Arrhythmia Reduction" },
              { value: "88%", label: "Therapy Adherence" },
              { value: "96%", label: "Safety Profile" }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.8 + index * 0.2 }}
              >
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                <div className="text-teal-100">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyMedicine;