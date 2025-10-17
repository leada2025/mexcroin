// src/components/Support.jsx
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import React from 'react'
const Support = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });

  const resources = [
    {
      title: "Patient Assistance Program",
      description: "Financial support options for eligible patients",
      icon: "💝",
      button: "Learn More",
      color: "from-purple-500 to-purple-600"
    },
    {
      title: "Doctor Consultations",
      description: "Connect with cardiac specialists for personalized care",
      icon: "👨‍⚕️",
      button: "Find a Doctor",
      color: "from-teal-500 to-teal-600"
    },
    {
      title: "Educational Resources",
      description: "Download brochures and treatment guides",
      icon: "📚",
      button: "Download",
      color: "from-blue-500 to-teal-500"
    },
    {
      title: "24/7 Support Line",
      description: "Get answers to your questions anytime",
      icon: "📞",
      button: "Call Now",
      color: "from-green-500 to-teal-500"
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
    <section id="support" className="py-20 bg-white" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Savings, Support & Resources
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive assistance programs and resources to support your treatment journey
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {resources.map((resource, index) => (
            <motion.div
              key={resource.title}
              variants={itemVariants}
              className="group"
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg card-hover border border-gray-100 h-full flex flex-col">
                <motion.div 
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${resource.color} flex items-center justify-center text-2xl text-white mb-4 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 5 }}
                >
                  {resource.icon}
                </motion.div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">
                  {resource.title}
                </h3>
                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">
                  {resource.description}
                </p>
                <motion.button
                  className={`w-full py-3 rounded-xl font-semibold text-white bg-gradient-to-br ${resource.color} shadow-lg hover:shadow-xl transition-all duration-300`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {resource.button}
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Support Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="bg-gradient-to-r from-teal-50 to-purple-50 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-800 mb-6">
                Your Health Partner
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We're committed to supporting you throughout your treatment journey. 
                From financial assistance to educational resources, we provide comprehensive 
                support for both patients and healthcare providers.
              </p>
              <div className="space-y-4">
                {[
                  "Co-pay assistance programs available",
                  "Insurance support and guidance",
                  "Personalized treatment education",
                  "Ongoing clinical support"
                ].map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="flex items-center text-gray-700"
                  >
                    <div className="w-2 h-2 bg-teal-500 rounded-full mr-3"></div>
                    {benefit}
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: 1 }}
            >
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
                <div className="text-6xl mb-4">📱</div>
                <h4 className="text-xl font-bold text-gray-800 mb-2">
                  Mobile App Available
                </h4>
                <p className="text-gray-600 mb-4">
                  Track your medication and connect with support
                </p>
                <motion.button
                  className="bg-gradient-to-r from-teal-500 to-purple-500 text-white px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Download Now
                </motion.button>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Support;