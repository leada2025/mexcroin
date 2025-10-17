// src/components/About.jsx
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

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

  const usageInfo = [
    {
      title: "Dosage & Administration",
      description: "Take regularly as advised by your doctor. Should be taken with food at fixed times for optimal results.",
      icon: "⏰"
    },
    {
      title: "Treatment Duration",
      description: "Do not stop abruptly without consulting your doctor. Regular follow-ups are essential during treatment.",
      icon: "📅"
    },
    {
      title: "Safety Monitoring",
      description: "Regular monitoring of liver and kidney function recommended while using this medicine.",
      icon: "🔍"
    }
  ];

  const precautions = [
    "Inform doctor about any severe heart, liver or kidney disease",
    "Share complete list of medications with your doctor",
    "Not usually recommended during pregnancy or breastfeeding",
    "Regular medical check-ups essential during treatment"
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
          className="text-center mb-5"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            About Mexcroin™
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Mexiletine 150 mg Capsules - A trusted solution for cardiac arrhythmia management
          </p>
        </motion.div>

        {/* Main Description */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8 }}
          className="bg-white rounded-3xl p-8 md:p-12 shadow-lg border border-gray-100 mb-16"
        >
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <div>
              <h3 className="text-3xl font-bold text-gray-800 mb-6">
                What is Mexcroin Capsule?
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <strong>Mexcroin Capsule</strong> is an anti-arrhythmic medicine used to treat certain types of 
                  arrhythmia (abnormal heart rhythm). It restores normal heart rhythm by blocking abnormal 
                  electrical signals in the heart. This helps to maintain a regular and steady heartbeat.
                </p>
                
                <p>
                  Mexcroin Capsule should be taken regularly as advised by the doctor. You should take it 
                  with food and at a fixed time. This medicine should not be stopped abruptly without 
                  consulting the doctor as this can worsen your condition. Regular follow-up with your 
                  doctor is advised while using this medicine.
                </p>
              </div>
            </div>
            
            <motion.div
              className="bg-gradient-to-br from-teal-50 to-purple-50 rounded-2xl p-6 border border-teal-100"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <h4 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <span className="w-8 h-8 bg-teal-500 rounded-full flex items-center justify-center text-white mr-3">💊</span>
                Key Benefits
              </h4>
              <ul className="space-y-3">
                {[
                  "Restores normal heart rhythm effectively",
                  "Blocks abnormal electrical signals in heart",
                  "Maintains regular and steady heartbeat",
                  "Proven clinical efficacy"
                ].map((benefit, index) => (
                  <motion.li 
                    key={benefit}
                    className="flex items-center text-gray-700"
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    <div className="w-2 h-2 bg-teal-500 rounded-full mr-3"></div>
                    {benefit}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </div>
        </motion.div>

        {/* Key Features */}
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

        {/* Usage Information */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="bg-gradient-to-r from-teal-500 to-purple-600 rounded-3xl p-8 md:p-12 text-white mb-16"
        >
          <h3 className="text-3xl font-bold mb-8 text-center">Usage Information</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {usageInfo.map((info, index) => (
              <motion.div
                key={info.title}
                className="text-center"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: 0.6 + index * 0.2 }}
              >
                <div className="text-4xl mb-4">{info.icon}</div>
                <h4 className="text-xl font-bold mb-3">{info.title}</h4>
                <p className="text-teal-100 leading-relaxed">{info.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Side Effects & Precautions */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Side Effects */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white mr-3">⚠️</span>
              Common Side Effects
            </h3>
            <div className="space-y-3">
              {[
                "Upper abdominal pain",
                "Lightheadedness",
                "Tremors",
                "Impaired coordination"
              ].map((sideEffect, index) => (
                <motion.div
                  key={sideEffect}
                  className="flex items-center text-gray-600"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <div className="w-2 h-2 bg-red-400 rounded-full mr-3"></div>
                  {sideEffect}
                </motion.div>
              ))}
            </div>
            <motion.p 
              className="mt-4 text-gray-500 text-sm italic"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ delay: 1.2 }}
            >
              Let your doctor know if you are bothered by any of these side effects or they get worse.
            </motion.p>
          </motion.div>

          {/* Precautions */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white mr-3">📋</span>
              Important Precautions
            </h3>
            <div className="space-y-3">
              {precautions.map((precaution, index) => (
                <motion.div
                  key={precaution}
                  className="flex items-center text-gray-600"
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 20 }}
                  transition={{ delay: 1.0 + index * 0.1 }}
                >
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mr-3"></div>
                  {precaution}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-teal-50 to-purple-50 rounded-3xl p-8 md:p-12 border border-teal-100">
            <h3 className="text-3xl font-bold text-gray-800 mb-4">
              Consult Your Doctor
            </h3>
            <p className="text-gray-600 text-lg mb-6 max-w-2xl mx-auto">
              This medicine requires proper medical supervision. Always consult your healthcare provider 
              for personalized advice and treatment recommendations.
            </p>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;