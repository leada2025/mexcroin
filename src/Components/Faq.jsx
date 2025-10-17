// src/components/FAQ.jsx
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

const FAQ = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, threshold: 0.3 });
  const [openIndex, setOpenIndex] = useState(null);

  const faqItems = [
    {
      question: "Is Mexcroin Capsule a beta blocker?",
      answer: "No, Mexcroin Capsule is not a beta blocker. It is a sodium channel blocker and belongs to antiarrhythmic class of medicine. It blocks the fast sodium channels in heart, and therefore, helps in treating ventricular arrhythmia (abnormal electrical activity). This medicine blocks certain electrical signals in the heart and stabilizes the heart rhythm."
    },
    {
      question: "Does Mexcroin Capsule lower heart rate?",
      answer: "Mexcroin Capsule may lower your heart rate. In addition to this, it may also cause palpitations, irregular heart beats, decrease in blood pressure and atrial fibrillation (abnormal heart rhythm). Therefore, you will probably be hospitalized when you begin your treatment with Mexcroin Capsule. Your doctor will monitor you carefully during this time and for as long as you continue to take Mexcroin Capsule."
    },
    {
      question: "Is Mexcroin Capsule bad for liver?",
      answer: "Yes, Mexcroin Capsule may cause liver damage. This may occur within a few weeks of starting Mexcroin Capsule and is more likely to occur in patients with heart failure. Patients who have impaired liver function are monitored carefully. Also, the half life of Mexcroin Capsule is prolonged in patients having liver problems and it stays for more time in body. Tell your doctor if you notice symptoms such as fatigue, dark or 'tea-colored' urine, loss of appetite for several days or longer, or pain and tenderness on the right side of the abdomen. Look out if your skin or the white part of your eyes turn yellow (jaundice) and consult your doctor immediately."
    },
    {
      question: "How do I stop taking Mexcroin Capsule?",
      answer: "Stopping this medicine suddenly may cause arrhythmias to return which will be harmful for you. Therefore, do not attempt to stop this medicine without consulting your doctor. It is recommended to stop this medicine gradually over 1-2 weeks. The duration of treatment varies from person to person and though no precise guide is available, withdrawal of Mexcroin Capsule should be attempted after a suitable arrhythmia-free period."
    },
    {
      question: "Do you take Mexcroin Capsule with food?",
      answer: "Yes, Mexcroin Capsule should be taken with food or antacids to prevent stomach upset. Mexcroin Capsule is usually prescribed to be taken thrice daily at an interval of every 8 hours. Some people may be advised to take it twice daily, every 12 hours, once their arrhythmias are controlled. You should take it at the same time everyday as this makes it easier for you to remember taking it. Also, drink sufficient quantity of water while sitting in an upright position. Check with your doctor if you are not sure."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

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
    <section id="faq" className="py-20 bg-gray-50" ref={ref}>
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get answers to common questions about Mexcroin™ and its usage
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="max-w-4xl mx-auto"
        >
          {faqItems.map((faq, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="mb-4"
            >
              <motion.div
                className={`bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden cursor-pointer transition-all duration-300 ${
                  openIndex === index ? 'ring-2 ring-teal-500' : 'hover:shadow-xl'
                }`}
                onClick={() => toggleFAQ(index)}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.995 }}
              >
                <div className="p-6 md:p-8">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg md:text-xl font-semibold text-gray-800 pr-4">
                      {faq.question}
                    </h3>
                    <motion.div
                      animate={{ rotate: openIndex === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="flex-shrink-0"
                    >
                      <svg 
                        className="w-6 h-6 text-teal-500" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </div>
                  
                  <motion.div
                    initial={false}
                    animate={{ 
                      height: openIndex === index ? 'auto' : 0,
                      opacity: openIndex === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 border-t border-gray-100">
                      <p className="text-gray-600 leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Help Section */}
       

        {/* Safety Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-8 text-center"
        >
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-6 max-w-4xl mx-auto">
            <div className="flex items-center justify-center mb-4">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold mr-3">
                ⚠️
              </div>
              <h4 className="text-lg font-semibold text-yellow-800">Important Notice</h4>
            </div>
            <p className="text-yellow-700 text-sm">
              This information is for educational purposes only. Always consult your healthcare provider for medical advice about your specific condition and treatment options. Do not disregard professional medical advice or delay in seeking it because of something you have read here.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;