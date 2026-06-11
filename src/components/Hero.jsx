import React from "react";
import { motion } from "framer-motion";
import { FaMosque, FaQuran, FaHandsHelping, FaArrowRight } from "react-icons/fa";
import bannerImg from '../assets/bannerImg.png'

const Hero = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100, damping: 12 },
    },
  };

  const imageVariants = {
    hidden: { scale: 0.8, opacity: 0, rotate: -5 },
    visible: {
      scale: 1,
      opacity: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 100, damping: 15, delay: 0.4 },
    },
  };

  return (
    <section className="bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col lg:flex-row items-center justify-between gap-12"
        >
          {/* Left Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div variants={itemVariants} className="inline-block mb-4">
              <span className="bg-emerald-100 text-emerald-700 text-sm font-semibold px-4 py-1.5 rounded-full">
                আস-সালামু আলাইকুম 👋
              </span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight"
            >
           আপনার দ্বীনকে {" "}
              <span className="text-yellow-500 relative inline-block">
                দৃঢ় করুন
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 10"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M0 5 L200 5"
                    stroke="#fbbf24"
                    strokeWidth="3"
                    strokeDasharray="4 4"
                    fill="none"
                  />
                </svg>
              </span>
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-gray-600 text-lg md:text-xl mt-6 max-w-xl mx-auto lg:mx-0"
            >
           দৈনন্দিন ইসলামিক চর্চার জন্য নামাজের সময়সূচি, কুরআন, হাদিস ও প্রয়োজনীয় দোয়া—সব একসাথে।
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mt-8"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-semibold shadow-md flex items-center justify-center gap-2 transition"
              >
                এখনই শুরু করুন <FaArrowRight />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-6 py-3 rounded-lg font-semibold transition"
              >
                ইন্ট্রো দেখুন
              </motion.button>
            </motion.div>

            {/* Trust indicators */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap items-center gap-6 justify-center lg:justify-start mt-8 text-gray-500 text-sm"
            >
              <div className="flex items-center gap-2">
                <FaMosque className="text-yellow-500" />
                <span>৫০০+ মসজিদ</span>
              </div>
              <div className="flex items-center gap-2">
                <FaQuran className="text-yellow-500" />
                <span>অ্যাথেন্টিক উৎস</span>
              </div>
              <div className="flex items-center gap-2">
                <FaHandsHelping className="text-yellow-500" />
                <span>দৈনিক স্মরণ</span>
              </div>
            </motion.div>
          </div>

          {/* Right Image / Illustration */}
          <motion.div
            variants={imageVariants}
            className="flex-1 flex justify-center"
          >
            <div className="relative w-full max-w-md">
              {/* Decorative gold circle */}
              <div className="absolute -top-4 -left-4 w-32 h-32 bg-yellow-100 rounded-full opacity-50 blur-2xl"></div>
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-emerald-100 rounded-full opacity-50 blur-2xl"></div>

              {/* Main illustration */}
              <div className="relative bg-white rounded-2xl shadow-2xl p-6 border border-gray-100">
                <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-4">
                  <img
                    src={bannerImg}
                    className="rounded-lg w-full h-auto object-cover shadow-md"
                  />
                </div>
                {/* Floating card 1 */}
                <div className="absolute -top-6 -right-6 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2 animate-bounce-slow">
                  <span className="text-yellow-500 text-xl">🕌</span>
                  <span className="text-xs font-semibold text-gray-700">নামাজ আদায় করুন</span>
                </div>
                {/* Floating card 2 */}
                <div className="absolute -bottom-5 -left-5 bg-white rounded-xl shadow-lg p-3 flex items-center gap-2 animate-pulse-slow">
                  <span className="text-emerald-500 text-xl">📖</span>
                  <span className="text-xs font-semibold text-gray-700">কুরআন তিলাওয়াত করুন</span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Custom animation keyframes (add to your global CSS or tailwind.config) */}
      <style jsx>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.05); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 3s infinite ease-in-out;
        }
        .animate-pulse-slow {
          animation: pulse-slow 2.5s infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;