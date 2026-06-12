// components/QuranTalks.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaQuran,
  FaSearch,
  FaFilter,
  FaHeart,
  FaBookOpen,
} from "react-icons/fa";

// Dummy data provided by user
const versesData = [
  {
    id: 1,
    arabic: "وَاسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ",
    english: "তোমরা ধৈর্য ও নামাজের মাধ্যমে সাহায্য চাও।",
    chapter: "ধৈর্য ও ইবাদত",
    reference: "সূরা আল-বাকারা 2:153",
  },
  {
    id: 2,
    arabic: "فَإِنَّ مَعَ الْعُسْرِ يُسْرًا",
    english: "নিশ্চয়ই কষ্টের সাথে সহজতা রয়েছে।",
    chapter: "আশা ও সহজতা",
    reference: "সূরা আশ-শারহ 94:6",
  },
  {
    id: 3,
    arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا",
    english: "আল্লাহ কোনো প্রাণকে তার সামর্থ্যের বাইরে দায়িত্ব দেন না।",
    chapter: "আল্লাহর ন্যায়বিচার",
    reference: "সূরা আল-বাকারা 2:286",
  },
  {
    id: 4,
    arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
    english: "জেনে রাখো, আল্লাহর স্মরণেই হৃদয় প্রশান্ত হয়।",
    chapter: "আধ্যাত্মিক শান্তি",
    reference: "সূরা আর-রাদ 13:28",
  },
  {
    id: 5,
    arabic: "وَلَا تَلْبِسُوا الْحَقَّ بِالْبَاطِلِ",
    english: "তোমরা সত্যকে মিথ্যার সাথে মিশিও না।",
    chapter: "সত্য ও ন্যায়",
    reference: "সূরা আল-বাকারা 2:42",
  },
  {
    id: 6,
    arabic: "وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَى",
    english: "তোমরা নেককাজ ও তাকওয়ায় একে অপরকে সাহায্য করো।",
    chapter: "সহযোগিতা ও তাকওয়া",
    reference: "সূরা আল-মায়িদা 5:2",
  },
  {
    id: 7,
    arabic: "وَأَنْ لَيْسَ لِلْإِنسَانِ إِلَّا مَا سَعَى",
    english: "মানুষ কেবল তার প্রচেষ্টার ফলই পাবে।",
    chapter: "পরিশ্রম ও ফলাফল",
    reference: "সূরা আন-নাজম 53:39",
  },
  {
    id: 8,
    arabic: "إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ",
    english: "নিশ্চয়ই আল্লাহ সৎকর্মশীলদের ভালোবাসেন।",
    chapter: "সৎকর্ম ও ভালোবাসা",
    reference: "সূরা আল-বাকারা 2:195",
  },
  {
    id: 9,
    arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
    english: "নিশ্চয়ই কষ্টের সাথে সহজতা রয়েছে।",
    chapter: "আশা ও ধৈর্য",
    reference: "সূরা আশ-শারহ 94:5"
  },
  {
    id: 10,
    arabic: "وَاصْبِرْ وَمَا صَبْرُكَ إِلَّا بِاللَّهِ",
    english: "তুমি ধৈর্য ধরো, আর তোমার ধৈর্য আল্লাহর সাহায্য ছাড়া নয়।",
    chapter: "ধৈর্য",
    reference: "সূরা আন-নাহল 16:127"
  },
  {
    id: 11,
    arabic: "ادْعُونِي أَسْتَجِبْ لَكُمْ",
    english: "তোমরা আমাকে ডাকো, আমি তোমাদের ডাকে সাড়া দেব।",
    chapter: "দোয়া ও ইবাদত",
    reference: "সূরা গাফির 40:60"
  },
  {
    id: 12,
    arabic: "فَاذْكُرُونِي أَذْكُرْكُمْ",
    english: "তোমরা আমাকে স্মরণ করো, আমি তোমাদের স্মরণ করব।",
    chapter: "যিকির",
    reference: "সূরা আল-বাকারা 2:152"
  },
  {
    id: 13,
    arabic: "إِنَّ اللَّهَ مَعَ الصَّابِرِينَ",
    english: "নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।",
    chapter: "ধৈর্য",
    reference: "সূরা আল-বাকারা 2:153"
  },
  {
    id: 14,
    arabic: "وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ",
    english: "আমার সফলতা কেবল আল্লাহর সাহায্যেই।",
    chapter: "তাওয়াক্কুল",
    reference: "সূরা হুদ 11:88"
  },
  {
    id: 15,
    arabic: "إِنَّ اللَّهَ يُحِبُّ التَّوَّابِينَ",
    english: "নিশ্চয়ই আল্লাহ তওবাকারীদের ভালোবাসেন।",
    chapter: "তওবা ও ক্ষমা",
    reference: "সূরা আল-বাকারা 2:222"
  },
  {
    id: 16,
    arabic: "وَلَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
    english: "আল্লাহর রহমত থেকে নিরাশ হয়ো না।",
    chapter: "আশা ও রহমত",
    reference: "সূরা আয-যুমার 39:53"
  },
  {
    id: 17,
    arabic: "إِنَّ اللَّهَ غَفُورٌ رَّحِيمٌ",
    english: "নিশ্চয়ই আল্লাহ ক্ষমাশীল ও দয়ালু।",
    chapter: "আল্লাহর গুণাবলি",
    reference: "সূরা আল-বাকারা 2:173"
  },
  {
    id: 18,
    arabic: "وَقُل رَّبِّ زِدْنِي عِلْمًا",
    english: "বলো: হে আমার রব, আমার জ্ঞান বৃদ্ধি করে দাও।",
    chapter: "জ্ঞান",
    reference: "সূরা ত্ব-হা 20:114"
  },
  {
    id: 19,
    arabic: "إِنَّ اللَّهَ يَأْمُرُ بِالْعَدْلِ",
    english: "নিশ্চয়ই আল্লাহ ন্যায়বিচারের নির্দেশ দেন।",
    chapter: "ন্যায় ও ইনসাফ",
    reference: "সূরা আন-নাহল 16:90"
  },
  {
    id: 20,
    arabic: "وَلَا تَسْتَوِي الْحَسَنَةُ وَلَا السَّيِّئَةُ",
    english: "ভালো ও মন্দ কখনো সমান নয়।",
    chapter: "নৈতিকতা",
    reference: "সূরা ফুসসিলাত 41:34"
  },
  {
    id: 21,
    arabic: "وَاعْبُدُوا اللَّهَ وَلَا تُشْرِكُوا بِهِ شَيْئًا",
    english: "আল্লাহর ইবাদত করো এবং তাঁর সাথে কাউকে শরিক করো না।",
    chapter: "তাওহীদ",
    reference: "সূরা আন-নিসা 4:36"
  },
  {
    id: 22,
    arabic: "كُلُّ نَفْسٍ ذَائِقَةُ الْمَوْتِ",
    english: "প্রত্যেক প্রাণীকে মৃত্যুর স্বাদ গ্রহণ করতে হবে।",
    chapter: "জীবন ও মৃত্যু",
    reference: "সূরা আলে ইমরান 3:185"
  },
  {
    id: 23,
    arabic: "إِنَّ اللَّهَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    english: "নিশ্চয়ই আল্লাহ সবকিছুর উপর ক্ষমতাবান।",
    chapter: "আল্লাহর ক্ষমতা",
    reference: "সূরা আল-বাকারা 2:20"
  },
  {
    id: 24,
    arabic: "وَأَقِيمُوا الصَّلَاةَ",
    english: "নামাজ প্রতিষ্ঠা করো।",
    chapter: "ইবাদত",
    reference: "সূরা আল-বাকারা 2:43"
  },
  {
    id: 25,
    arabic: "وَأَحْسِنُوا إِنَّ اللَّهَ يُحِبُّ الْمُحْسِنِينَ",
    english: "ভালো কাজ করো, নিশ্চয়ই আল্লাহ সৎকর্মশীলদের ভালোবাসেন।",
    chapter: "ভালো কাজ",
    reference: "সূরা আল-বাকারা 2:195"
  },
  {
    id: 26,
    arabic: "إِنَّ اللَّهَ مَعَ الْمُتَّقِينَ",
    english: "নিশ্চয়ই আল্লাহ মুত্তাকীদের সাথে আছেন।",
    chapter: "তাকওয়া",
    reference: "সূরা আত-তাওবা 9:36"
  },
  {
    id: 27,
    arabic: "فَإِنَّ اللَّهَ خَيْرُ الرَّازِقِينَ",
    english: "নিশ্চয়ই আল্লাহ সর্বোত্তম রিজিকদাতা।",
    chapter: "রিজিক",
    reference: "সূরা আল-জুমুয়া 62:11"
  },
  {
    id: 28,
    arabic: "وَكُلُوا وَاشْرَبُوا وَلَا تُسْرِفُوا",
    english: "খাও ও পান করো, কিন্তু অপচয় করো না।",
    chapter: "জীবনাচার",
    reference: "সূরা আল-আরাফ 7:31"
  }

];

const QuranTalks = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedChapter, setSelectedChapter] = useState("All");
  const [favorites, setFavorites] = useState(new Set());

  // Extract unique chapters from data
  const chapters = ["All", ...new Set(versesData.map((v) => v.chapter))];

  // Filter verses based on search and chapter
  const filteredVerses = versesData.filter((verse) => {
    const matchesSearch =
      searchTerm === "" ||
      verse.arabic.includes(searchTerm) ||
      verse.english.includes(searchTerm) ||
      verse.reference.includes(searchTerm);
    const matchesChapter =
      selectedChapter === "All" || verse.chapter === selectedChapter;
    return matchesSearch && matchesChapter;
  });

  // Toggle favorite
  const toggleFavorite = (id) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(id)) {
      newFavorites.delete(id);
    } else {
      newFavorites.add(id);
    }
    setFavorites(newFavorites);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const cardVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-800"
          >
            কুরআনের বার্তা
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <FaQuran className="text-yellow-500" />
            আল্লাহ যা বলেন, সেটাই চূড়ান্ত সত্য এবং সেটাই মানুষের জন্য সর্বোত্তম পথ।
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 justify-between items-center">
          <div className="relative w-full md:w-96">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by Arabic, Bengali, or reference..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            <div className="flex items-center gap-2 text-gray-600">
              <FaFilter />
              <span className="text-sm">Chapter:</span>
            </div>
            {chapters.map((chapter) => (
              <button
                key={chapter}
                onClick={() => setSelectedChapter(chapter)}
                className={`px-3 py-1 rounded-full text-sm transition ${
                  selectedChapter === chapter
                    ? "bg-emerald-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {chapter}
              </button>
            ))}
          </div>
        </div>

        {/* Verses Grid */}
        {filteredVerses.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500">No verses found. Try another search.</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredVerses.map((verse) => (
              <motion.div
                key={verse.id}
                variants={cardVariants}
                whileHover={{ y: -5 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden border-t-4 border-yellow-400 hover:shadow-xl transition-all"
              >
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full">
                      {verse.chapter}
                    </span>
                    <button
                      onClick={() => toggleFavorite(verse.id)}
                      className={`transition ${
                        favorites.has(verse.id)
                          ? "text-red-500"
                          : "text-gray-300 hover:text-red-400"
                      }`}
                    >
                      <FaHeart />
                    </button>
                  </div>

                  <p className="text-right text-2xl font-arabic leading-loose text-gray-800">
                    {verse.arabic}
                  </p>

                  <div className="mt-4 pt-3 border-t border-gray-100">
                    <p className="text-gray-700 text-base leading-relaxed">
                      {verse.english}
                    </p>
                    <div className="flex items-center gap-2 mt-3 text-xs text-gray-400">
                      <FaBookOpen />
                      <span>{verse.reference}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Reflection Footer */}
        <div className="mt-10 p-4 bg-white rounded-xl shadow-md border-l-4 border-yellow-400">
          <p className="text-gray-600 text-sm italic">
            "This is the Book about which there is no doubt, a guidance for those
            conscious of Allah." (Quran 2:2) — Take a moment to reflect on these
            verses and let them illuminate your heart.
          </p>
        </div>
      </div>
    </section>
  );
};

export default QuranTalks;