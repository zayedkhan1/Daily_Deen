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
  category: "সকাল ও সন্ধ্যা",
  title: "সকাল ও সন্ধ্যার সুরক্ষার দোয়া",
  arabic:
    "اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ وَأُشْهِدُ حَمَلَةَ عَرْشِكَ وَمَلَائِكَتَكَ وَجَمِيعَ خَلْقِكَ أَنَّكَ أَنْتَ اللَّهُ لَا إِلَهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ",
  translation:
    "হে আল্লাহ! আমি এই সকালে আপনাকে, আপনার আরশ বহনকারী ফেরেশতাগণকে, আপনার সকল ফেরেশতাকে এবং আপনার সমস্ত সৃষ্টিকে সাক্ষী রাখছি যে, আপনি একমাত্র আল্লাহ, আপনি ছাড়া কোনো উপাস্য নেই, আপনার কোনো শরিক নেই এবং মুহাম্মদ (ﷺ) আপনার বান্দা ও রাসূল।",
  source: "আবু দাউদ, ৪/৩২২",
  reference: "দৈনিক সুরক্ষা",
},
{
  id: 2,
  category: "সকাল ও সন্ধ্যা",
  title: "ক্ষমা প্রার্থনার দোয়া",
  arabic:  " ( আস্তাগফিরুল্লাহ ওয়া আতুবু ইলাইহি ) أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ   "  ,
  translation: "আমি আল্লাহর কাছে ক্ষমা চাই এবং তাঁর নিকট তাওবা করি।",
  source: "বুখারি, ৭/১৬৮",
  reference: "যিকির",
},
{
  id: 3,
  category: "ঘরে প্রবেশ ও বের হওয়া",
  title: "বাড়ি থেকে বের হওয়ার দোয়া",
  arabic:
    "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
  translation:
    "আল্লাহর নামে (বের হচ্ছি), আল্লাহর উপর ভরসা করলাম। আল্লাহর সাহায্য ছাড়া কোনো শক্তি ও সামর্থ্য নেই।",
  source: "আবু দাউদ, ৫০৯৫",
  reference: "সুরক্ষা",
},
{
  id: 4,
  category: "ঘরে প্রবেশ ও বের হওয়া",
  title: "বাড়িতে প্রবেশের দোয়া",
  arabic:
    "بِسْمِ اللَّهِ وَلَجْنَا وَبِسْمِ اللَّهِ خَرَجْنَا وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
  translation:
    "আল্লাহর নামে আমরা প্রবেশ করি, আল্লাহর নামে আমরা বের হই এবং আমাদের প্রতিপালক আল্লাহর উপরই আমরা ভরসা করি।",
  source: "আবু দাউদ",
  reference: "বরকত",
},
{
  id: 5,
  category: "খাওয়া ও পান করা",
  title: "খাওয়ার পূর্বের দোয়া",
  arabic: "بِسْمِ اللَّهِ",
  translation: "আল্লাহর নামে।",
  source: "বুখারি, ৭/৮৮",
  reference: "বরকত",
},
{
  id: 6,
  category: "খাওয়া ও পান করা",
  title: "খাওয়ার পরের দোয়া",
  arabic:
    "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
  translation:
    "সমস্ত প্রশংসা আল্লাহর, যিনি আমাকে এই খাদ্য খাওয়ালেন এবং আমার কোনো শক্তি বা সামর্থ্য ছাড়াই তা আমাকে দান করলেন।",
  source: "তিরমিযি, ৩৪৫৮",
  reference: "কৃতজ্ঞতা",
},
{
  id: 7,
  category: "সফর",
  title: "সফরের দোয়া",
  arabic:
    "اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى وَمِنَ الْعَمَلِ مَا تَرْضَى",
  translation:
    "হে আল্লাহ! আমরা এই সফরে আপনার কাছে নেকি, তাকওয়া এবং এমন আমল প্রার্থনা করি যা আপনাকে সন্তুষ্ট করে।",
  source: "মুসলিম, ১৩৪২",
  reference: "নিরাপত্তা",
},
{
  id: 8,
  category: "ক্ষমা ও তাওবা",
  title: "সাইয়্যিদুল ইস্তিগফার (সর্বোত্তম ক্ষমা প্রার্থনার দোয়া)",
  arabic:
    "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
  translation:
    "হে আল্লাহ! আপনি আমার প্রতিপালক, আপনি ছাড়া কোনো উপাস্য নেই। আপনি আমাকে সৃষ্টি করেছেন এবং আমি আপনার বান্দা। আমি আমার সাধ্য অনুযায়ী আপনার অঙ্গীকার ও প্রতিশ্রুতির উপর অটল আছি। আমি আমার কৃতকর্মের অনিষ্ট থেকে আপনার আশ্রয় চাই। আপনার দেওয়া নিয়ামতের স্বীকৃতি দিচ্ছি এবং আমার গুনাহ স্বীকার করছি। অতএব আমাকে ক্ষমা করুন, কারণ আপনি ছাড়া গুনাহ ক্ষমাকারী আর কেউ নেই।",
  source: "বুখারি, ৮/১৬৮",
  reference: "মহান ক্ষমা",
},
{
  id: 9,
  category: "স্বাস্থ্য ও সুস্থতা",
  title: "রোগমুক্তির দোয়া",
  arabic:
    "أَسْأَلُ اللَّهَ الْعَظِيمَ رَبَّ الْعَرْشِ الْعَظِيمِ أَنْ يَشْفِيَكَ",
  translation:
    "আমি মহান আল্লাহর কাছে প্রার্থনা করি, যিনি মহান আরশের রব, তিনি যেন আপনাকে সুস্থতা দান করেন।",
  source: "তিরমিযি, ২০৮৩",
  reference: "রোগীর জন্য",
},
{
  id: 10,
  category: "পিতা-মাতা ও পরিবার",
  title: "পিতা-মাতার জন্য দোয়া",
  arabic:
    "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
  translation:
    "হে আমার রব! তাদের প্রতি দয়া করুন, যেমন তারা শৈশবে আমাকে লালন-পালন করেছেন।",
  source: "আল-কুরআন ১৭:২৪",
  reference: "রহমত",
},
{
  id: 11,
  category: "দুশ্চিন্তা ও কষ্ট",
  title: "দুশ্চিন্তা ও দুঃখ দূর করার দোয়া",
  arabic:
    "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ سَمَّيْتَ بِهِ نَفْسَكَ أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي وَنُورَ صَدْرِي وَجَلَاءَ حُزْنِي وَذَهَابَ هَمِّي",
  translation:
    "হে আল্লাহ! আমি আপনার বান্দা, আপনার বান্দার পুত্র এবং আপনার বান্দীর পুত্র। আমার কপাল আপনার হাতে। আপনার বিধান আমার উপর কার্যকর এবং আপনার ফয়সালা আমার ব্যাপারে ন্যায়সঙ্গত। আমি আপনার সকল নামের উসিলায় আপনার কাছে প্রার্থনা করছি, যেসব নাম দ্বারা আপনি নিজেকে নামকরণ করেছেন, অথবা আপনার কিতাবে নাযিল করেছেন, অথবা আপনার সৃষ্টির কাউকে শিক্ষা দিয়েছেন, অথবা নিজের অদৃশ্য জ্ঞানে সংরক্ষণ করে রেখেছেন—আপনি যেন কুরআনকে আমার হৃদয়ের প্রশান্তি, বক্ষের আলো, দুঃখ দূর করার মাধ্যম এবং দুশ্চিন্তা অপসারণের উপায় বানিয়ে দেন।",
  source: "মুসনাদ আহমাদ, ১/৩৯১",
  reference: "প্রশান্তি",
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
            দৈনন্দিন দোয়াসমূহ
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <FaHandsPraying  className="text-yellow-500" />
    
            জীবনের প্রতিটি ক্ষেত্রে কুরআন ও সুন্নাহ থেকে সংকলিত সহীহ দোয়াসমূহ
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
                <span className="text-yellow-300 font-semibold">আজকের নির্বাচিত দোয়া</span>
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
              placeholder="দোয়া অনুসন্ধান করুন (আরবি, ইংরেজি, শিরোনাম)..."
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
          <p>সকল দোয়া কুরআন ও সহীহ হাদিস (বুখারি, মুসলিম ইত্যাদি) থেকে সংকলিত।</p>
        </div>
      </div>
    </section>
  );
};

export default Duas;