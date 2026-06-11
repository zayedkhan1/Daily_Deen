import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaQuran,
  FaLanguage,
  FaBookOpen,
 
  FaVolumeUp,
  FaSpinner,
} from "react-icons/fa";
import { MdAutoAwesome } from "react-icons/md";

const DailyAyat = () => {
  const [ayah, setAyah] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tafsir, setTafsir] = useState("");
  const [loadingTafsir, setLoadingTafsir] = useState(false);
  const [playingAudio, setPlayingAudio] = useState(false);
  const [audioUrl, setAudioUrl] = useState("");

  // Helper: Get a random Ayah key (e.g., 1:1 to 114:6)
  const getRandomAyahKey = () => {
    const totalSurahs = 114;
    const surahNumber = Math.floor(Math.random() * totalSurahs) + 1;

    // Approximate max ayahs per surah (simple range)
    const maxAyahsMap = {
      1: 7, 2: 286, 3: 200, 4: 176, 5: 120, 6: 165, 7: 206, 8: 75, 9: 129, 10: 109,
      11: 123, 12: 111, 13: 43, 14: 52, 15: 99, 16: 128, 17: 111, 18: 110, 19: 98,
      20: 135, 21: 112, 22: 78, 23: 118, 24: 64, 25: 77, 26: 227, 27: 93, 28: 88,
      29: 69, 30: 60, 31: 34, 32: 30, 33: 73, 34: 54, 35: 45, 36: 83, 37: 182, 38: 88,
      39: 75, 40: 85, 41: 54, 42: 53, 43: 89, 44: 59, 45: 37, 46: 35, 47: 38, 48: 29,
      49: 18, 50: 45, 51: 60, 52: 49, 53: 62, 54: 55, 55: 78, 56: 96, 57: 29, 58: 22,
      59: 24, 60: 13, 61: 14, 62: 11, 63: 11, 64: 18, 65: 12, 66: 12, 67: 30, 68: 52,
      69: 52, 70: 44, 71: 28, 72: 28, 73: 20, 74: 56, 75: 40, 76: 31, 77: 50, 78: 40,
      79: 46, 80: 42, 81: 29, 82: 19, 83: 36, 84: 25, 85: 22, 86: 17, 87: 19, 88: 26,
      89: 30, 90: 20, 91: 15, 92: 21, 93: 11, 94: 8, 95: 8, 96: 19, 97: 5, 98: 8,
      99: 8, 100: 11, 101: 11, 102: 8, 103: 3, 104: 9, 105: 5, 106: 4, 107: 7, 108: 3,
      109: 6, 110: 3, 111: 5, 112: 4, 113: 5, 114: 6,
    };
    const maxAyah = maxAyahsMap[surahNumber] || 10;
    const ayahNumber = Math.floor(Math.random() * maxAyah) + 1;
    return `${surahNumber}:${ayahNumber}`;
  };

  // Fetch Ayah data
  const fetchAyah = async (ayahKey) => {
    setLoading(true);
    setError("");
    setAudioUrl("");
    setPlayingAudio(false);
    try {
      // Fetch Ayah text and translation
      const response = await fetch(
         `https://api.alquran.cloud/v1/ayah/${ayahKey}/editions/quran-uthmani,en.sahih`
        
      );
      const data = await response.json();
      if (data.code === 200 && data.data.length === 2) {
        const arabicData = data.data[0];
        const translationData = data.data[1];
        setAyah({
          key: ayahKey,
          arabic: arabicData.text,
          translation: translationData.text,
          surahName: arabicData.surah.name,
          surahEnglishName: arabicData.surah.englishName,
          numberInSurah: arabicData.numberInSurah,
        });
      } else {
        throw new Error("Failed to fetch Ayah");
      }
    } catch (err) {
      setError("Unable to load today's verse. Please refresh the page.");
      setAyah(null);
    } finally {
      setLoading(false);
    }
  };

  // Fetch Tafsir for the Ayah
  const fetchTafsir = async (surahNumber, ayahNumber) => {
    setLoadingTafsir(true);
    try {
      const response = await fetch(
        `https://cdn.jsdelivr.net/gh/spa5k/tafsir_api@main/tafsir/en-tafsir-ibn-kathir/${surahNumber}/${ayahNumber}.json`
      );
      if (response.ok) {
        const data = await response.json();
        const tafsirText = data.text
          .replace(/<[^>]*>/g, "")
          .split(" ")
          .slice(0, 80)
          .join(" ") + "...";
        setTafsir(tafsirText);
      } else {
        setTafsir("Reflect on this verse and seek its wisdom in the full Tafsir.");
      }
    } catch (err) {
      setTafsir("Tafsir not available for this verse.");
    } finally {
      setLoadingTafsir(false);
    }
  };

  // Load Daily Ayah (new or cached)
  const loadDailyAyah = async () => {
    const today = new Date().toISOString().split("T")[0];
    const cached = localStorage.getItem(`dailyAyah_${today}`);
    if (cached) {
      const cachedData = JSON.parse(cached);
      setAyah(cachedData.ayah);
      setTafsir(cachedData.tafsir || "");
      if (cachedData.audioUrl) setAudioUrl(cachedData.audioUrl);
      setLoading(false);
      return;
    }
    const ayahKey = getRandomAyahKey();
    await fetchAyah(ayahKey);
  };

  // Fetch new random Ayah (for refresh)
  const refreshAyah = async () => {
    const ayahKey = getRandomAyahKey();
    await fetchAyah(ayahKey);
  };

  // Load audio URL
  const loadAudio = async () => {
    if (!ayah) return;
    if (audioUrl) {
      setPlayingAudio(!playingAudio);
      return;
    }
    try {
      const response = await fetch(
        `https://api.alquran.cloud/v1/ayah/${ayah.key}/ar.alafasy`
      );
      const data = await response.json();
      if (data.code === 200 && data.data.audio) {
        const url = data.data.audio;
        setAudioUrl(url);
        setPlayingAudio(true);
      } else {
        setError("Audio not available for this verse.");
      }
    } catch (err) {
      console.error("Audio fetch error:", err);
    }
  };

  // Handle Audio Playback
  useEffect(() => {
    if (playingAudio && audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play().catch((err) => console.error("Audio play error:", err));
      audio.onended = () => setPlayingAudio(false);
      return () => {
        audio.pause();
        audio.currentTime = 0;
      };
    }
  }, [playingAudio, audioUrl]);

  // Load data on mount and fetch tafsir when ayah changes
  useEffect(() => {
    loadDailyAyah();
  }, []);

  useEffect(() => {
    if (ayah && !tafsir && !loadingTafsir) {
      const [surah, ayahNum] = ayah.key.split(":");
      fetchTafsir(surah, ayahNum);
    }
  }, [ayah]);

  // Cache current Ayah and Tafsir
  useEffect(() => {
    if (ayah && tafsir) {
      const today = new Date().toISOString().split("T")[0];
      localStorage.setItem(
        `dailyAyah_${today}`,
        JSON.stringify({ ayah, tafsir, audioUrl })
      );
    }
  }, [ayah, tafsir, audioUrl]);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };
  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <FaSpinner className="animate-spin text-emerald-500 text-5xl" />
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
            দৈনিক আয়াত
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3">একটি আয়াত প্রতিদিন আপনার হৃদয়কে সংযুক্ত রাখে</p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-center mb-6"
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        {ayah && (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-6"
          >
            {/* Verse Card */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-2xl shadow-xl overflow-hidden border-t-4 border-yellow-400"
            >
              {/* Surah Info */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-6 py-4">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <div className="flex items-center gap-2">
                    <FaQuran className="text-emerald-600" />
                    <h3 className="font-semibold text-gray-800">
                      Surah {ayah.surahName} ({ayah.surahEnglishName})
                    </h3>
                  </div>
                  <span className="text-sm bg-white px-3 py-1 rounded-full text-emerald-600 font-medium shadow-sm">
                    Verse {ayah.numberInSurah}
                  </span>
                </div>
              </div>

              {/* Arabic Text */}
              <div className="p-6 text-center bg-gray-50">
                <p className="text-2xl md:text-3xl font-arabic leading-loose text-gray-800">
                  {ayah.arabic}
                </p>
              </div>

              {/* Translation */}
              <div className="p-6 border-t border-gray-100">
                <div className="flex items-center gap-2 text-emerald-600 mb-3">
                  <FaLanguage size={18} />
                  <span className="font-semibold">অনুবাদ (Sahih International)</span>
                </div>
                <p className="text-gray-700 leading-relaxed">{ayah.translation}</p>
              </div>

              {/* Action Buttons */}
              <div className="px-6 pb-6 flex flex-wrap justify-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={loadAudio}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                    playingAudio
                      ? "bg-emerald-600 text-white"
                      : "bg-emerald-500 text-white hover:bg-emerald-600"
                  } shadow-md`}
                >
                  <FaVolumeUp />
                  {playingAudio ? "Playing..." : "Listen"}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={refreshAyah}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                >
                  <MdAutoAwesome />
                  নতুন আয়াত
                </motion.button>
              </div>
            </motion.div>

            {/* Tafsir Card */}
            <motion.div
              variants={itemVariants}
              className="bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-400"
            >
              <div className="flex items-center gap-2 text-yellow-600 mb-3">
                <FaBookOpen />
                <h3 className="font-semibold">তাফসীর (সংক্ষিপ্ত অন্তর্দৃষ্টি)</h3>
              </div>
              {loadingTafsir ? (
                <div className="flex justify-center py-4">
                  <FaSpinner className="animate-spin text-emerald-500 text-2xl" />
                </div>
              ) : (
                <p className="text-gray-600 leading-relaxed">{tafsir}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default DailyAyat;