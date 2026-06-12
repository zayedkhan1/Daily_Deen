// components/Jikir.jsx
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaHeart,
  FaSearch,
  FaInfoCircle,
} from "react-icons/fa";
import { GiPrayerBeads } from "react-icons/gi";

const Jikir = () => {
  // Comprehensive list of important adhkar (dhikr)
  const adhkarList = [

    {
    "id": 1,
    "arabic": "أَسْتَغْفِرُ اللَّهَ",
    "transliteration": "আস্তাগফিরুল্লাহ",
    "translation": "আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি",
    "meaning": "আল্লাহর নিকট নিজের গুনাহের জন্য ক্ষমা চাওয়া",
    "virtue": "নবীজী ﷺ প্রতিদিন ১০০ বার ইস্তিগফার করতেন। এটি পড়লে আল্লাহ তাআলা সব সংকট থেকে মুক্তির পথ দেখান এবং অভাবনীয় উৎস থেকে রিজিক দান করেন। [00:05:28]",
    "count": "অগণিত / যত বেশি সম্ভব",
    "category": "ইস্তিগফার"
  },
  {
    "id": 2,
    "arabic": "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ",
    "transliteration": "আল্লাহুম্মা সাল্লি আলা মুহাম্মাদিও ওয়া আলা আলি মুহাম্মদ",
    "translation": "হে আল্লাহ! আপনি মুহাম্মদ ﷺ এবং তাঁর বংশধরদের ওপর রহমত বর্ষণ করুন",
    "meaning": "রাসূলুল্লাহ ﷺ এর প্রতি দরূদ ও সালাত প্রেরণ করা",
    "virtue": "যে ব্যক্তি নবীজী ﷺ এর প্রতি একবার দরূদ পাঠ করবে, আল্লাহ তাআলা তার প্রতি ১০ বার রহমত নাজিল করবেন, ১০টি গুনাহ মাফ করবেন এবং ১০টি মর্যাদা বৃদ্ধি করবেন। [00:01:16]",
    "count": "অগণিত / যত বেশি সম্ভব",
    "category": "দরূদ"
  },
  {
    "id": 3,
    "arabic": "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    "transliteration": "লা হাওলা ওয়ালা কুওয়াতা ইল্লা বিল্লাহ",
    "translation": "আল্লাহর সাহায্য ছাড়া (পাপ থেকে) ফিরে থাকার কোনো উপায় এবং (সৎ কাজ করার) কোনো শক্তি নেই",
    "meaning": "আল্লাহর ওপর পূর্ণ নির্ভরশীলতা এবং নিজের অক্ষমতা প্রকাশ",
    "virtue": "রাসূল ﷺ বলেছেন, এটি জান্নাতের গুপ্তধনসমূহের মধ্য থেকে একটি অমূল্য গুপ্তধন। [00:08:49]",
    "count": "অগণিত",
    "category": "জিকির"
  },
  {
    "id": 4,
    "arabic": "يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    "transliteration": "ইয়া যাল জালালি ওয়াল ইকরাম",
    "translation": "হে মহিমাময় ও মহানুভব",
    "meaning": "আল্লাহর মহান দুটি গুণবাচক নামে তাঁকে ডাকা",
    "virtue": "রাসূল ﷺ এই জিকিরটি আঁকড়ে ধরতে (বেশি বেশি পড়তে) নির্দেশ দিয়েছেন, কারণ এর মাধ্যমে দোয়া করলে আল্লাহ তাআলা বান্দার ডাক ফিরিয়ে দেন না। [00:06:38]",
    "count": "অগণিত",
    "category": "জিকির ও দোয়া"
  },
  {
    "id": 5,
    "arabic": "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    "transliteration": "লা ইলাহা ইল্লা আন্তা সুবহানাকা ইন্নি কুন্তু মিনায যলিমিন",
    "translation": "আপনি ছাড়া কোনো সত্য উপাস্য নেই, আপনি পরম পবিত্র। নিশ্চয়ই আমি অপরাধীদের অন্তর্ভুক্ত",
    "meaning": "ইউনুস (আ.) এর দোয়া (দোয়া ইউনূস) - নিজের ভুল স্বীকার করে আল্লাহর পবিত্রতা ঘোষণা",
    "virtue": "যেকোনো বিপদে-আপদে বা কঠিন সমস্যায় এই দোয়া পাঠ করলে আল্লাহ তাআলা বান্দাকে চরম বিপদ থেকে উদ্ধার করেন ও দোয়া কবুল করেন। [00:09:12]",
    "count": "অগণিত",
    "category": "দোয়া"
  },
  {
    id: 6,
    arabic: "سُبْحَانَ اللَّهِ وَالْحَمْدُ لِلَّهِ وَلَا إِلَهَ إِلَّا اللَّهُ وَاللَّهُ أَكْبَرُ",
    transliteration: "সুবহানাল্লাহি ওয়াল হামদুলিল্লাহি ওয়া লা ইলাহা ইল্লাল্লাহু ওয়াল্লাহু আকবার",
    translation: "আল্লাহ পবিত্র, সমস্ত প্রশংসা আল্লাহর, আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই এবং আল্লাহ সবচেয়ে মহান",
    meaning: "চারটি তাসবিহ এর সমষ্টি যা তাওহীদ ও আল্লাহর বড়ত্ব প্রকাশ করে",
    virtue: "রাসূল ﷺ বলেছেন, পৃথিবীর বুকে এই বাক্যগুলো আল্লাহর কাছে সবচেয়ে প্রিয় এবং সূর্য যে সমস্ত জিনিসের ওপর উদিত হয় তার সবকিছুর চেয়ে এই জিকিরটি উত্তম। [00:11:10]",
    count: "অগণিত",
    category: "জিকির"
  }, 
 {
  id: 7,
  arabic: "سُبْحَانَ اللَّهِ",
  transliteration: "সুবহানাল্লাহ",
  translation: "আল্লাহ পবিত্র",
  meaning: "আল্লাহ সকল প্রকার ত্রুটি ও অপূর্ণতা থেকে মুক্ত",
  virtue:
    "যে ব্যক্তি ১০০ বার 'সুবহানাল্লাহ' বলে, তার জন্য এক হাজার নেকি লেখা হয় অথবা এক হাজার গুনাহ মাফ করা হয়। (সহিহ মুসলিম)",
  count: 100,
  category: "তাসবীহ",
},

{
  id: 12,
  arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
  transliteration: "সুবহানাল্লাহি ওয়া বিহামদিহি",
  translation: "আল্লাহ পবিত্র এবং তাঁরই প্রশংসা",
  meaning: "প্রশংসাসহ আল্লাহর পবিত্রতা ঘোষণা",
  virtue:
    "যে ব্যক্তি দিনে ১০০ বার এটি বলে, তার গুনাহসমূহ ক্ষমা করা হয়, যদিও তা সমুদ্রের ফেনার মতো হয়। (বুখারি)",
  count: 100,
  category: "সমন্বিত যিকির",
},
{
  id: 13,
  arabic: "سُبْحَانَ اللَّهِ الْعَظِيمِ وَبِحَمْدِهِ",
  transliteration: "সুবহানাল্লাহিল আযীম ওয়া বিহামদিহি",
  translation: "মহান আল্লাহ পবিত্র এবং তাঁরই প্রশংসা",
  meaning: "আল্লাহর মহত্ত্ব ও প্রশংসা ঘোষণা",
  virtue:
    "এটি পাঠকারীর জন্য জান্নাতে একটি খেজুর গাছ রোপণ করা হয়। (তিরমিযি)",
  count: 100,
  category: "সমন্বিত যিকির",
},
{
  id: 14,
  arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",
  transliteration: "আল্লাহুম্মা সাল্লি আলা মুহাম্মাদ",
  translation: "হে আল্লাহ, মুহাম্মাদের উপর রহমত বর্ষণ করুন",
  meaning: "রাসূল ﷺ-এর উপর দরূদ পাঠ",
  virtue:
    "যে ব্যক্তি তাঁর উপর একবার দরূদ পাঠ করে, আল্লাহ তার উপর দশটি রহমত নাযিল করেন। (মুসলিম)",
  count: 10,
  category: "দরূদ",
},
{
  id: 15,
  arabic: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ",
  transliteration: "হাসবিয়াল্লাহু লা ইলাহা ইল্লা হুয়া",
  translation: "আল্লাহই আমার জন্য যথেষ্ট, তিনি ছাড়া কোনো উপাস্য নেই",
  meaning: "শুধুমাত্র আল্লাহর উপর ভরসা",
  virtue:
    "যে ব্যক্তি সকাল-সন্ধ্যায় সাতবার এটি বলে, আল্লাহ তার জন্য যথেষ্ট হয়ে যান। (আবু দাউদ)",
  count: 7,
  category: "তাওয়াক্কুল",
},
{
  id: 16,
  arabic: "رَبِّ اغْفِرْ لِي",
  transliteration: "রব্বিগফির লি",
  translation: "হে আমার রব, আমাকে ক্ষমা করুন",
  meaning: "সরাসরি আল্লাহর কাছে ক্ষমা প্রার্থনা",
  virtue:
    "রাসূল ﷺ সিজদার মাঝখানে এটি বেশি বেশি পাঠ করতেন। (বুখারি)",
  count: 3,
  category: "দোয়া",
},
{
  id: 17,
  arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ",
  transliteration: "লা ইলাহা ইল্লাল্লাহু ওয়াহদাহু লা শারীকা লাহু",
  translation: "আল্লাহ ছাড়া কোনো উপাস্য নেই, তিনি একক, তাঁর কোনো শরীক নেই",
  meaning: "আল্লাহর একত্বের স্বীকৃতি",
  virtue:
    "যে ব্যক্তি দিনে ১০০ বার এটি বলে, সে ১০ জন দাস মুক্ত করার সমপরিমাণ সওয়াব পায়। (বুখারি)",
  count: 100,
  category: "তাহলীল",
}
  ];

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredAdhkar, setFilteredAdhkar] = useState(adhkarList);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Extract unique categories
  const categories = ["All", ...new Set(adhkarList.map((item) => item.category))];

  // Filter based on search and category
  React.useEffect(() => {
    let filtered = adhkarList;
    if (selectedCategory !== "All") {
      filtered = filtered.filter((item) => item.category === selectedCategory);
    }
    if (searchTerm.trim()) {
      const query = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (item) =>
          item.arabic.includes(query) ||
          item.transliteration.toLowerCase().includes(query) ||
          item.translation.toLowerCase().includes(query) ||
          item.category.toLowerCase().includes(query)
      );
    }
    setFilteredAdhkar(filtered);
  }, [searchTerm, selectedCategory]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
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
            গুরুত্বপূর্ণ দৈনিক যিকিরসমূহ
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <GiPrayerBeads className="text-yellow-500" />
             এই শক্তিশালী যিকিরগুলোর মাধ্যমে আল্লাহকে স্মরণ করুন
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 justify-between">
          <div className="relative flex-1 max-w-md">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="যিকির খুঁজুন: আরবি, উচ্চারণ বা অর্থ লিখুন..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-sm transition ${
                  selectedCategory === cat
                    ? "bg-emerald-500 text-white"
                    : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Adhkar Grid */}
        {filteredAdhkar.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500">কোনো যিকির খুঁজে পাওয়া যায়নি !! অনুগ্রহ করে অন্য কিছু লিখে আবার চেষ্টা করুন।</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredAdhkar.map((item) => (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className="bg-white rounded-xl shadow-md overflow-hidden border-l-4 border-yellow-400 hover:shadow-lg transition"
              >
                <div className="p-5">
                  <div className="flex justify-between items-start mb-3">
                    <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full">
                      {item.category}
                    </span>
                    <span className="text-gray-400 text-xs">
                      Recommended: {item.count}x daily
                    </span>
                  </div>
                  <p className="text-right text-2xl font-arabic leading-loose text-gray-800">
                    {item.arabic}
                  </p>
                  <p className="text-emerald-600 font-semibold text-sm mt-2">
                    {item.transliteration}
                  </p>
                  <p className="text-gray-700 text-sm mt-1 italic">
                    {item.translation}
                  </p>
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <div className="flex items-start gap-2">
                      <FaHeart className="text-yellow-500 mt-0.5 flex-shrink-0" />
                      <p className="text-xs text-gray-600 leading-relaxed">
                        {item.virtue}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Virtue of Dhikr Reminder */}
        <div className="mt-10 bg-white rounded-xl shadow-md p-5 border-t-4 border-yellow-400">
          <div className="flex items-center gap-2 mb-2">
            <FaInfoCircle className="text-emerald-600" />
            <h3 className="font-bold text-gray-800">যিকিরের মর্যাদা</h3>
          </div>
          <p className="text-gray-600 text-sm">
            আল্লাহ তাআলা বলেন:{" "}
            <span className="italic">
              "তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করব।" (সূরা আল-বাকারা ২:১৫২) |
            </span>{" "}
            রাসূল ﷺ বলেছেন :{" "}
            <span className="italic">
             "যে ব্যক্তি তার রবকে স্মরণ করে এবং যে স্মরণ করে না, তাদের উদাহরণ জীবিত ও মৃত ব্যক্তির মতো।" (সহিহ বুখারি) |
            </span>{" "}
            যিকির হৃদয়কে জীবন্ত করে, ঈমানকে শক্তিশালী করে এবং আল্লাহর নৈকট্য লাভের অন্যতম মাধ্যম। তাই প্রতিদিনের জীবনের একটি নিয়মিত অংশ হিসেবে যিকিরকে অন্তর্ভুক্ত করুন। সকাল-সন্ধ্যায়, নামাজের পরে এবং অবসর সময়ে আল্লাহর স্মরণে নিজেকে ব্যস্ত রাখুন। 🤲✨
          </p>
        </div>
      </div>
    </section>
  );
};

export default Jikir;