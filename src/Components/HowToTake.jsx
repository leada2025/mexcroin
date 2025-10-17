// src/components/HowToTake.jsx
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import React from 'react'
const HowToTake = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const steps = [
    {
      step: "01",
      title: "Consult Your Physician",
      description: "Always follow your healthcare provider's prescription and dosage instructions",
      time: "Before Starting",
      icon: "👨‍⚕️"
    },
    {
      step: "02",
      title: "Morning Dose",
      description: "Take one 150 mg capsule with breakfast to maintain consistent blood levels",
      time: "8:00 AM",
      icon: "🌅"
    },
    {
      step: "03",
      title: "Evening Dose",
      description: "Take the second capsule with dinner for 24-hour cardiac protection",
      time: "8:00 PM",
      icon: "🌙"
    },
    {
      step: "04",
      title: "Regular Monitoring",
      description: "Attend scheduled follow-ups to optimize your treatment plan",
      time: "Ongoing",
      icon: "📊"
    }
  ];

  const warnings = [
    "Do not crush or chew capsules",
    "Take with food to minimize gastrointestinal effects",
    
    "Inform your doctor of all other medications",
    "Regular cardiac monitoring required"
  ];

  return (
    <section id="how-to-take" className="py-20 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            How to Take Mexcroin™
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Follow these simple steps for optimal therapeutic results and safety
          </p>
        </motion.div>

        {/* Steps Timeline */}
        <div className="relative mb-16">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-teal-400 to-purple-500 hidden md:block"></div>
          
          <div className="space-y-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className={`flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? 'md:flex-row-reverse' : ''
                }`}
              >
                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'} mb-8 md:mb-0`}>
                  <motion.div 
                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 card-hover"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                        {step.step}
                      </div>
                      <div className="text-3xl">{step.icon}</div>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 mb-3 leading-relaxed">
                      {step.description}
                    </p>
                    <div className="flex items-center text-teal-600 font-semibold">
                      <span className="w-2 h-2 bg-teal-500 rounded-full mr-2"></span>
                      {step.time}
                    </div>
                  </motion.div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-teal-500 rounded-full border-4 border-white shadow-lg"></div>

                {/* Spacer for alternating layout */}
                <div className="md:w-1/2"></div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Warnings and Important Info */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="bg-red-50 border border-red-200 rounded-2xl p-8"
        >
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
              ⚠️
            </div>
            <h3 className="text-2xl font-bold text-gray-800">
              Important Safety Information
            </h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {warnings.map((warning, index) => (
              <motion.div
                key={warning}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: 1 + index * 0.1 }}
                className="flex items-center text-red-700"
              >
                <div className="w-2 h-2 bg-red-500 rounded-full mr-3"></div>
                {warning}
              </motion.div>
            ))}
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 1.5 }}
            className="mt-6 p-4 bg-white rounded-lg border border-red-300"
          >
            <p className="text-red-800 font-semibold">
              💡 Remember: Always consult your healthcare provider before making any changes to your medication regimen. 
              Do not discontinue treatment without medical supervision.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowToTake;