import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaQuran,
  FaSearch,
  FaPlay,
  FaPause,
  FaAngleLeft,
  FaTimes,
} from "react-icons/fa";

const Quran = () => {
  const [surahs, setSurahs] = useState([]);
  const [selectedSurah, setSelectedSurah] = useState(null);
  const [verses, setVerses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [playingAudio, setPlayingAudio] = useState(null);
  const [audio, setAudio] = useState(null);

  // Load list of Surahs
  useEffect(() => {
    const fetchSurahs = async () => {
      try {
        const res = await fetch("https://api.alquran.cloud/v1/surah");
        const data = await res.json();
        if (data.code === 200) {
          setSurahs(data.data);
          // Auto-select first Surah
          setSelectedSurah(data.data[0]);
        }
      } catch (error) {
        console.error("Failed to load surahs:", error);
      }
    };
    fetchSurahs();
  }, []);

  // Load verses when selectedSurah changes
  useEffect(() => {
    if (!selectedSurah) return;
    const fetchVerses = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://api.alquran.cloud/v1/surah/${selectedSurah.number}/editions/quran-uthmani,en.sahih`
        );
        const data = await res.json();
        if (data.code === 200 && data.data.length === 2) {
          const arabicVerses = data.data[0].ayahs;
          const englishVerses = data.data[1].ayahs;
          const combined = arabicVerses.map((ayah, idx) => ({
            number: ayah.numberInSurah,
            arabic: ayah.text,
            translation: englishVerses[idx]?.text || "",
          }));
          setVerses(combined);
        }
      } catch (err) {
        console.error("Failed to load verses:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchVerses();
  }, [selectedSurah]);

  // Play / Pause audio for a verse
  const toggleAudio = async (verseNumber, arabicText) => {
    if (playingAudio === verseNumber) {
      if (audio) {
        audio.pause();
        setPlayingAudio(null);
      }
      return;
    }
    if (audio) {
      audio.pause();
    }
    // Fetch audio from Alafasy
    const url = `https://cdn.islamic.network/quran/audio/128/ar.alafasy/${selectedSurah.number}/${verseNumber}.mp3`;
    const newAudio = new Audio(url);
    newAudio.play();
    newAudio.onended = () => setPlayingAudio(null);
    setAudio(newAudio);
    setPlayingAudio(verseNumber);
  };

  // Filter surahs by search
  const filteredSurahs = surahs.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.englishName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Close sidebar on mobile when a surah is selected
  const handleSurahSelect = (surah) => {
    setSelectedSurah(surah);
    setSidebarOpen(false);
  };

  return (
    <section className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-800"
          >
            The Noble Quran
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <FaQuran className="text-yellow-500" />
            Read, listen, and reflect
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Surah Sidebar (Desktop) & Mobile Drawer */}
          <div
            className={`
              fixed inset-0 z-50 lg:relative lg:z-0 lg:block lg:w-80
              transform transition-transform duration-300 ease-in-out
              ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
            `}
          >
            <div className="h-full bg-white rounded-xl shadow-lg overflow-hidden flex flex-col">
              {/* Sidebar Header */}
              <div className="p-4 bg-green-900 text-white flex justify-between items-center">
                <h3 className="font-bold">Surahs</h3>
                <button
                  className="lg:hidden text-white"
                  onClick={() => setSidebarOpen(false)}
                >
                  <FaTimes />
                </button>
              </div>
              {/* Search */}
              <div className="p-3 border-b">
                <div className="relative">
                  <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search surah..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-emerald-500"
                  />
                </div>
              </div>
              {/* Surah List */}
              <div className="flex-1 overflow-y-auto">
                {filteredSurahs.map((surah) => (
                  <button
                    key={surah.number}
                    onClick={() => handleSurahSelect(surah)}
                    className={`
                      w-full text-left px-4 py-3 border-b border-gray-100
                      hover:bg-emerald-50 transition
                      ${
                        selectedSurah?.number === surah.number
                          ? "bg-emerald-100 border-l-4 border-emerald-500"
                          : ""
                      }
                    `}
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-800">
                          {surah.number}. {surah.englishName}
                        </p>
                        <p className="text-xs text-gray-500">
                          {surah.name} • {surah.revelationType} • {surah.numberOfAyahs} verses
                        </p>
                      </div>
                      <span className="text-emerald-600 text-sm">{surah.number}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Overlay for mobile */}
          {sidebarOpen && (
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={() => setSidebarOpen(false)}
            />
          )}

          {/* Main Quran Reader */}
          <div className="flex-1">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden mb-4 bg-emerald-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 shadow-md"
            >
              <FaAngleLeft /> Browse Surahs
            </button>

            {selectedSurah && (
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                {/* Surah Header */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 text-center border-b">
                  <h2 className="text-2xl font-bold text-gray-800">
                    {selectedSurah.englishName}
                  </h2>
                  <p className="text-gray-600">
                    {selectedSurah.name} • {selectedSurah.revelationType} •{" "}
                    {selectedSurah.numberOfAyahs} verses
                  </p>
                </div>

                {/* Verses */}
                {loading ? (
                  <div className="flex justify-center py-20">
                    <div className="animate-pulse text-emerald-500">Loading verses...</div>
                  </div>
                ) : (
                  <div className="divide-y divide-gray-100">
                    {verses.map((verse) => (
                      <motion.div
                        key={verse.number}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: verse.number * 0.01 }}
                        className="p-5 hover:bg-gray-50 transition"
                      >
                        {/* Verse number and audio */}
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-2 py-1 rounded-full">
                              {verse.number}
                            </span>
                            <button
                              onClick={() => toggleAudio(verse.number, verse.arabic)}
                              className="text-emerald-600 hover:text-emerald-700"
                            >
                              {playingAudio === verse.number ? <FaPause /> : <FaPlay />}
                            </button>
                          </div>
                        </div>
                        {/* Arabic */}
                        <p className="text-right text-2xl font-arabic leading-loose text-gray-800">
                          {verse.arabic}
                        </p>
                        {/* Translation */}
                        <p className="text-gray-600 text-sm mt-3 italic leading-relaxed">
                          {verse.translation}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Footer reminder */}
        <div className="mt-10 text-center text-xs text-gray-400">
          <p>Translation: Sahih International • Recitation: Mishary Alafasy</p>
        </div>
      </div>
    </section>
  );
};

export default Quran;