
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBookOpen,
  FaRandom,
  FaArrowLeft,
  FaArrowRight,
  FaQuoteLeft,
  FaQuoteRight,
} from "react-icons/fa";

// Curated list of authentic hadiths (Sahih Bukhari, Muslim, etc.)
const hadithCollection = [
  {
    id: 1,
    arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
    english:
      "Actions are judged by intentions, and every person will get what they intended.",
    narrator: "Umar ibn Al-Khattab (RA)",
    reference: "Sahih Bukhari, Book 1, Hadith 1",
  },
  {
    id: 2,
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
    english:
      "Whoever believes in Allah and the Last Day, let them speak good or remain silent.",
    narrator: "Abu Hurairah (RA)",
    reference: "Sahih Bukhari, Book 78, Hadith 103",
  },
  {
    id: 3,
    arabic: "لاَ يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    english:
      "None of you truly believes until he loves for his brother what he loves for himself.",
    narrator: "Anas ibn Malik (RA)",
    reference: "Sahih Bukhari, Book 2, Hadith 13",
  },
  {
    id: 4,
    arabic: "اطْلُبُوا الْعِلْمَ مِنَ الْمَهْدِ إِلَى اللَّحْدِ",
    english:
      "Seek knowledge from the cradle to the grave.",
    narrator: "Various chains",
    reference: "Sunan Ibn Majah, Book 1, Hadith 224",
  },
  {
    id: 5,
    arabic: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    english:
      "The true Muslim is one from whose tongue and hand other Muslims are safe.",
    narrator: "Abdullah ibn Amr (RA)",
    reference: "Sahih Bukhari, Book 2, Hadith 9",
  },
  {
    id: 6,
    arabic: "الدُّعَاءُ هُوَ الْعِبَادَةُ",
    english: "Supplication (Du'a) is worship itself.",
    narrator: "An-Nu'man ibn Bashir (RA)",
    reference: "Sunan Abi Dawud, Book 8, Hadith 1479",
  },
  {
    id: 7,
    arabic: "خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ",
    english: "The best among you are those who learn the Qur'an and teach it.",
    narrator: "Uthman ibn Affan (RA)",
    reference: "Sahih Bukhari, Book 61, Hadith 545",
  },
  {
    id: 8,
    arabic: "لَا تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ",
    english:
      "Do not belittle any act of kindness, even meeting your brother with a cheerful face.",
    narrator: "Abu Dharr (RA)",
    reference: "Sahih Muslim, Book 32, Hadith 6266",
  },
  {
    id: 9,
    arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيُكْرِمْ جَارَهُ",
    english:
      "Whoever believes in Allah and the Last Day, let him honor his neighbor.",
    narrator: "Abu Hurairah (RA)",
    reference: "Sahih Bukhari, Book 73, Hadith 45",
  },
  {
    id: 10,
    arabic: "الْحَلَالُ بَيِّنٌ وَالْحَرَامُ بَيِّنٌ",
    english: "The lawful is clear, and the unlawful is clear.",
    narrator: "An-Nu'man ibn Bashir (RA)",
    reference: "Sahih Bukhari, Book 2, Hadith 49",
  },
  {
    id: 11,
    arabic: "إِنَّ اللَّهَ جَمِيلٌ يُحِبُّ الْجَمَالَ",
    english: "Allah is beautiful and loves beauty.",
    narrator: "Abdullah ibn Mas'ud (RA)",
    reference: "Sahih Muslim, Book 1, Hadith 147",
  },
  {
    id: 12,
    arabic: "رِضَا اللَّهِ فِي رِضَا الْوَالِدَيْنِ",
    english: "Allah's pleasure is in the pleasure of the parents.",
    narrator: "Abdullah ibn Amr (RA)",
    reference: "Sunan At-Tirmidhi, Book 25, Hadith 1899",
  },
];

const Hadis = () => {
  const [currentHadith, setCurrentHadith] = useState(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 left, 1 right

  // Initialize random hadith
  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * hadithCollection.length);
    setIndex(randomIndex);
    setCurrentHadith(hadithCollection[randomIndex]);
  }, []);

  // Update current hadith when index changes
  useEffect(() => {
    if (hadithCollection[index]) {
      setCurrentHadith(hadithCollection[index]);
    }
  }, [index]);

  const getNewRandom = () => {
    let newIndex = Math.floor(Math.random() * hadithCollection.length);
    while (newIndex === index && hadithCollection.length > 1) {
      newIndex = Math.floor(Math.random() * hadithCollection.length);
    }
    setDirection(newIndex > index ? 1 : -1);
    setIndex(newIndex);
  };

  const nextHadith = () => {
    if (index + 1 < hadithCollection.length) {
      setDirection(1);
      setIndex(index + 1);
    } else {
      setDirection(1);
      setIndex(0);
    }
  };

  const prevHadith = () => {
    if (index - 1 >= 0) {
      setDirection(-1);
      setIndex(index - 1);
    } else {
      setDirection(-1);
      setIndex(hadithCollection.length - 1);
    }
  };

  // Animation variants for sliding effect
  const slideVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 300, damping: 25 },
    },
    exit: (direction) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
      transition: { duration: 0.2 },
    }),
  };

  if (!currentHadith) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-pulse text-emerald-500">Loading Hadith...</div>
      </div>
    );
  }

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-800"
          >
            Hadith of the Day
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <FaBookOpen className="text-yellow-500" />
            Words of Prophet Muhammad ﷺ
          </p>
        </div>

        {/* Main Hadith Card */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentHadith.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="bg-white rounded-2xl shadow-xl overflow-hidden border-t-4 border-yellow-400"
            >
              {/* Quote icons */}
              <div className="flex justify-between px-6 pt-6 text-yellow-400/30">
                <FaQuoteLeft className="text-3xl" />
                <FaQuoteRight className="text-3xl" />
              </div>

              {/* Arabic text (if available) */}
              {currentHadith.arabic && (
                <div className="px-6 pt-2 text-center">
                  <p className="text-xl md:text-2xl font-arabic text-gray-800 leading-loose">
                    {currentHadith.arabic}
                  </p>
                </div>
              )}

              {/* English translation */}
              <div className="px-6 py-4">
                <p className="text-gray-700 text-lg md:text-xl leading-relaxed text-center">
                  {currentHadith.english}
                </p>
              </div>

              {/* Narrator and reference */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4 mt-2">
                <p className="text-emerald-700 font-medium text-center">
                  — {currentHadith.narrator}
                </p>
                <p className="text-gray-500 text-sm text-center mt-1">
                  {currentHadith.reference}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="px-6 py-5 flex flex-wrap justify-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={prevHadith}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-2 rounded-lg flex items-center gap-2 transition"
                >
                  <FaArrowLeft /> Previous
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={getNewRandom}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-lg flex items-center gap-2 shadow-md transition"
                >
                  <FaRandom /> Random
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={nextHadith}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-5 py-2 rounded-lg flex items-center gap-2 transition"
                >
                  Next <FaArrowRight />
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Counter and info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-500">
            Hadith {index + 1} of {hadithCollection.length}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Authentic narrations from Sahih Bukhari, Muslim, and other major collections.
          </p>
        </div>

        {/* Spiritual reminder */}
        <div className="mt-10 p-4 bg-white rounded-xl shadow-md border-l-4 border-yellow-400">
          <p className="text-gray-600 text-sm italic">
            "Whoever preserves forty hadiths for my Ummah, Allah will raise them as a
            jurist and scholar." — Prophet Muhammad ﷺ
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hadis;