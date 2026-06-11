import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {

  FaSearch,

  FaStar,
  FaFilter,
} from "react-icons/fa";
import { FaHandsPraying } from "react-icons/fa6";

const Duas = () => {
  // Comprehensive dua collection
  const duasData = [
    // Morning & Evening
    {
      id: 1,
      category: "Morning & Evening",
      title: "Dua for Morning & Evening Protection",
      arabic:
        "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
      translation:
        "O Allah, I have entered a new morning and I call upon You and the bearers of Your Throne, Your angels, and all Your creation to bear witness that You are Allah, none has the right to be worshipped except You alone, without partner, and that Muhammad is Your slave and Messenger.",
      source: "Abu Dawud, 4/322",
      reference: "Daily Protection",
    },
    {
      id: 2,
      category: "Morning & Evening",
      title: "Dua for Forgiveness",
      arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
      translation: "I seek forgiveness from Allah and repent to Him.",
      source: "Bukhari, 7/168",
      reference: "Remembrance",
    },
    // Entering/Leaving Home
    {
      id: 3,
      category: "Entering & Leaving Home",
      title: "Dua for Leaving Home",
      arabic:
        "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
      translation:
        "In the name of Allah, I put my trust in Allah. There is no might nor power except with Allah.",
      source: "Abu Dawud, 5095",
      reference: "Protection",
    },
    {
      id: 4,
      category: "Entering & Leaving Home",
      title: "Dua for Entering Home",
      arabic:
        "بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
      translation:
        "In the name of Allah we enter and in the name of Allah we leave, and upon our Lord we rely.",
      source: "Abu Dawud",
      reference: "Blessings",
    },
    // Before/After Eating
    {
      id: 5,
      category: "Eating & Drinking",
      title: "Dua Before Eating",
      arabic: "بِسْمِ اللَّهِ",
      translation: "In the name of Allah.",
      source: "Bukhari, 7/88",
      reference: "Blessing",
    },
    {
      id: 6,
      category: "Eating & Drinking",
      title: "Dua After Eating",
      arabic:
        "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
      translation:
        "All praise is due to Allah who fed me this and provided it for me without any might or power on my part.",
      source: "Tirmidhi, 3458",
      reference: "Gratitude",
    },
    // Travel
    {
      id: 7,
      category: "Travel",
      title: "Dua for Travel",
      arabic:
        "اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى وَمِنَ الْعَمَلِ مَا تَرْضَى",
      translation:
        "O Allah, we ask You for righteousness, piety, and deeds that please You during this journey of ours.",
      source: "Muslim, 1342",
      reference: "Safety",
    },
    // General Duas
    {
      id: 8,
      category: "Forgiveness & Repentance",
      title: "Sayyidul Istighfar (Best Dua for Forgiveness)",
      arabic:
        "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
      translation:
        "O Allah, You are my Lord, none has the right to be worshipped but You. You created me and I am Your servant. I abide by Your covenant and promise as best I can. I seek refuge in You from the evil I have done. I acknowledge Your favors upon me and I confess my sins. So forgive me, for none forgives sins but You.",
      source: "Bukhari, 8/168",
      reference: "Major Forgiveness",
    },
    {
      id: 9,
      category: "Health & Well-being",
      title: "Dua for Healing (Sickness)",
      arabic:
        "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ",
      translation:
        "I ask Allah, the Mighty, the Lord of the Mighty Throne, to cure you.",
      source: "Tirmidhi, 2083",
      reference: "For sick person",
    },
    {
      id: 10,
      category: "Parents & Family",
      title: "Dua for Parents",
      arabic:
        "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
      translation:
        "My Lord, have mercy on them as they raised me when I was small.",
      source: "Quran 17:24",
      reference: "Mercy",
    },
    {
      id: 11,
      category: "Anxiety & Distress",
      title: "Dua for Anxiety and Sorrow",
      arabic:
        "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ سَمَّيْتَ بِهِ نَفْسَكَ أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي وَنُورَ صَدْرِي وَجَلَاءَ حُزْنِي وَذَهَابَ هَمِّي",
      translation:
        "O Allah, I am Your servant, son of Your servant, son of Your maidservant. My forelock is in Your hand. Your command over me is ever executed and Your decree over me is just. I ask You by every name belonging to You which You have named Yourself with, or revealed in Your Book, or taught to any of Your creation, or which You have kept in the knowledge of the unseen with You – that You make the Quran the spring of my heart, the light of my chest, the banisher of my grief and the remover of my anxiety.",
      source: "Ahmad 1/391",
      reference: "Peace",
    },
  ];

  const categories = [
    "All",
    "Morning & Evening",
    "Entering & Leaving Home",
    "Eating & Drinking",
    "Travel",
    "Forgiveness & Repentance",
    "Health & Well-being",
    "Parents & Family",
    "Anxiety & Distress",
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [duaOfDay, setDuaOfDay] = useState(null);
  const [filteredDuas, setFilteredDuas] = useState(duasData);

  // Set Dua of the Day (random but persistent for the day)
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const stored = localStorage.getItem(`duaOfDay_${today}`);
    if (stored) {
      setDuaOfDay(JSON.parse(stored));
    } else {
      const randomIndex = Math.floor(Math.random() * duasData.length);
      const selected = duasData[randomIndex];
      setDuaOfDay(selected);
      localStorage.setItem(`duaOfDay_${today}`, JSON.stringify(selected));
    }
  }, []);

  // Filter based on category & search
  useEffect(() => {
    let filtered = duasData;
    if (activeCategory !== "All") {
      filtered = filtered.filter((dua) => dua.category === activeCategory);
    }
    if (searchTerm.trim()) {
      filtered = filtered.filter(
        (dua) =>
          dua.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          dua.arabic.includes(searchTerm) ||
          dua.translation.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }
    setFilteredDuas(filtered);
  }, [activeCategory, searchTerm]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-800"
          >
            Daily Duas (Supplications)
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <FaHandsPraying  className="text-yellow-500" />
    
            Authentic duas for every aspect of life
          </p>
        </div>

        {/* Featured: Dua of the Day */}
        {duaOfDay && (
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="mb-10 bg-gradient-to-r from-green-800 to-green-900 rounded-2xl shadow-xl overflow-hidden"
          >
            <div className="p-6 text-white">
              <div className="flex items-center gap-2 mb-2">
                <FaStar className="text-yellow-400" />
                <span className="text-yellow-300 font-semibold">Dua of the Day</span>
              </div>
              <p className="text-right text-2xl font-arabic leading-loose">
                {duaOfDay.arabic}
              </p>
              <p className="italic text-gray-200 mt-3">"{duaOfDay.translation}"</p>
              <p className="text-sm text-emerald-200 mt-2">
                — {duaOfDay.source} • {duaOfDay.reference}
              </p>
            </div>
          </motion.div>
        )}

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search duas (Arabic, English, title)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="relative">
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-8 focus:ring-emerald-500 cursor-pointer"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
            <FaFilter className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        {/* Duas Grid */}
        {filteredDuas.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500">No duas found. Try another search.</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            <AnimatePresence>
              {filteredDuas.map((dua) => (
                <motion.div
                  key={dua.id}
                  variants={itemVariants}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-xl shadow-md overflow-hidden border-l-4 border-yellow-400 hover:shadow-lg transition"
                >
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-gray-800 text-lg">{dua.title}</h3>
                      <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                        {dua.category}
                      </span>
                    </div>
                    <p className="text-right text-xl font-arabic leading-loose text-gray-800 mt-2">
                      {dua.arabic}
                    </p>
                    <p className="text-gray-600 text-sm italic mt-3">
                      "{dua.translation}"
                    </p>
                    <div className="mt-3 flex justify-between items-center text-xs text-gray-400">
                      <span>Source: {dua.source}</span>
                      <span>{dua.reference}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Footer note */}
        <div className="text-center text-xs text-gray-400 mt-10">
          <p>All duas are authentic from Quran and Hadith (Bukhari, Muslim, etc.)</p>
        </div>
      </div>
    </section>
  );
};

export default Duas;