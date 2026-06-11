import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaPlus,
  FaMinus,
  FaUndo,
  FaStar,
  FaHandPeace,
  FaPrayingHands,
} from "react-icons/fa";
import { GiPrayerBeads } from "react-icons/gi";

const JikirCounter = () => {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(33);
  const [completed, setCompleted] = useState(false);
  const [lastIncrement, setLastIncrement] = useState(0);

  // Check completion whenever count or target changes
  useEffect(() => {
    if (count >= target && !completed) {
      setCompleted(true);
      // Optional: trigger browser vibration if supported
      if (window.navigator && window.navigator.vibrate) {
        window.navigator.vibrate(200);
      }
    } else if (count < target && completed) {
      setCompleted(false);
    }
  }, [count, target, completed]);

  // Increment counter
  const increment = (step = 1) => {
    setCount((prev) => {
      const newCount = prev + step;
      setLastIncrement(step);
      return newCount;
    });
  };

  // Decrement counter
  const decrement = (step = 1) => {
    setCount((prev) => {
      const newCount = Math.max(0, prev - step);
      setLastIncrement(-step);
      return newCount;
    });
  };

  // Reset current counter
  const reset = () => {
    setCount(0);
    setCompleted(false);
    setLastIncrement(0);
  };

  // Change target preset
  const setTargetPreset = (newTarget) => {
    setTarget(newTarget);
    if (count >= newTarget) {
      setCompleted(true);
    } else {
      setCompleted(false);
    }
  };

  // Format progress percentage
  const progressPercent = Math.min((count / target) * 100, 100);

  // Animation for the count number
  const countVariants = {
    initial: { scale: 0.8, opacity: 0 },
    animate: { scale: 1, opacity: 1, transition: { type: "spring", stiffness: 300 } },
    exit: { scale: 0.8, opacity: 0 },
  };

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        {/* Header with gold accent */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-800"
          >
            Digital Tasbih
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <GiPrayerBeads className="text-yellow-500" />
            Remember Allah with every bead
          </p>
        </div>

        {/* Main Counter Card */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-xl overflow-hidden border-t-4 border-yellow-400"
        >
          {/* Top bar - current goal */}
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-3 flex justify-between items-center flex-wrap gap-2">
            <div className="flex items-center gap-2">
              <FaPrayingHands className="text-emerald-600" />
              <span className="font-medium text-gray-700">Your Goal:</span>
            </div>
            <div className="flex gap-2">
              {[33, 34, 99, 100].map((preset) => (
                <button
                  key={preset}
                  onClick={() => setTargetPreset(preset)}
                  className={`px-3 py-1 rounded-full text-sm transition ${
                    target === preset
                      ? "bg-emerald-500 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Main Circular Display */}
          <div className="py-8 flex justify-center">
            <div className="relative w-48 h-48 md:w-56 md:h-56">
              {/* Progress Ring (SVG) */}
              <svg className="absolute inset-0 w-full h-full -rotate-90">
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth="12"
                />
                <circle
                  cx="50%"
                  cy="50%"
                  r="45%"
                  fill="none"
                  stroke={completed ? "#fbbf24" : "#10b981"}
                  strokeWidth="12"
                  strokeDasharray={`${2 * Math.PI * 45}%`}
                  strokeDashoffset={`${(1 - progressPercent / 100) * 2 * Math.PI * 45}%`}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={count}
                    variants={countVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="text-center"
                  >
                    <span className="text-5xl md:text-6xl font-bold text-gray-800">
                      {count}
                    </span>
                    <div className="text-sm text-gray-500 mt-1">
                      / {target}
                    </div>
                  </motion.div>
                </AnimatePresence>
                {completed && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-2 -right-2 bg-yellow-400 rounded-full p-1"
                  >
                    <FaStar className="text-white text-sm" />
                  </motion.div>
                )}
              </div>
            </div>
          </div>

          {/* Progress bar (alternative) */}
          <div className="px-6 mb-4">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full transition-all duration-300 ${
                  completed ? "bg-yellow-400" : "bg-emerald-500"
                }`}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-center text-xs text-gray-500 mt-2">
              {Math.round(progressPercent)}% completed
            </p>
          </div>

          {/* Action Buttons */}
          <div className="px-6 pb-8 space-y-4">
            {/* Main increment / decrement row */}
            <div className="flex justify-center gap-6">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => decrement(1)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-md transition"
              >
                <FaMinus />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => increment(1)}
                className={`${
                  completed ? "bg-yellow-500 hover:bg-yellow-600" : "bg-emerald-500 hover:bg-emerald-600"
                } text-white w-20 h-20 rounded-full flex items-center justify-center text-3xl shadow-lg transition`}
              >
                <FaPlus />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => increment(5)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white w-16 h-16 rounded-full flex items-center justify-center text-xl shadow-md transition"
              >
                +5
              </motion.button>
            </div>

            {/* Second row: quick add, reset, tool buttons */}
            <div className="flex flex-wrap justify-center gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => increment(10)}
                className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-lg font-medium hover:bg-emerald-200 transition"
              >
                +10
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => increment(33)}
                className="bg-yellow-100 text-yellow-700 px-4 py-2 rounded-lg font-medium hover:bg-yellow-200 transition"
              >
                +33
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={reset}
                className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg font-medium flex items-center gap-2 hover:bg-gray-300 transition"
              >
                <FaUndo /> Reset
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Dhikr Suggestions Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8 bg-white rounded-xl shadow-md p-5 border-l-4 border-yellow-400"
        >
          <h3 className="font-semibold text-gray-800 flex items-center gap-2">
            <FaHandPeace className="text-yellow-500" />
           প্রস্তাবিত যিকির
          </h3>
          <div className="mt-3 space-y-2 text-sm text-gray-600">
            <p>✨সুবহানাল্লাহ (৩৩ বার) • আলহামদুলিল্লাহ (৩৩ বার) • আল্লাহু আকবার (৩৪ বার)</p>
            <p>💎লা ইলাহা ইল্লাল্লাহ • আস্তাগফিরুল্লাহ</p>
            <p>🌙দরুদ শরীফ • প্রতি নামাজের পর আয়াতুল কুরসি</p>
          </div>
        </motion.div>

        {/* Hint */}
        <p className="text-center text-xs text-gray-400 mt-6">
          “প্রতিটি যিকির গণনা করতে + বোতাম চাপুন। লক্ষ্য পূরণ হলে উদযাপন করুন!”
        </p>
      </div>
    </section>
  );
};

export default JikirCounter;