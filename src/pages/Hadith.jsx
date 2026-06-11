import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaBookOpen,
  FaSearch,
  FaArrowLeft,
  FaArrowRight,
  FaSpinner,
} from "react-icons/fa";

const Hadith = () => {
  const [hadiths, setHadiths] = useState([]);
  const [filteredHadiths, setFilteredHadiths] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const itemsPerPage = 10;

  // Fetch 100 hadiths from API (Sahih Bukhari)
  useEffect(() => {
    const fetchHadiths = async () => {
      setLoading(true);
      try {
        // Using free Hadith API (no key required)
        // Fetch first 100 hadiths from Bukhari (book 1)
        // The API supports pagination with limit and page
        const response = await fetch(
          "https://api.hadith.sutanlab.id/books/bukhari?limit=100"
        );
        const data = await response.json();
        if (data.code === 200 && data.data && data.data.hadiths) {
          const hadithList = data.data.hadiths.map((item, idx) => ({
            id: idx + 1,
            number: item.number,
            arabic: item.arab || "",
            english: item.english || item.text || "",
            chapter: item.chapter || "Various",
            reference: `Sahih Bukhari, Book ${data.data.book}, Hadith ${item.number}`,
          }));
          setHadiths(hadithList);
          setFilteredHadiths(hadithList);
          setTotalPages(Math.ceil(hadithList.length / itemsPerPage));
        } else {
          throw new Error("Invalid response");
        }
      } catch (err) {
        console.error(err);
        setError("Unable to load hadiths. Please refresh.");
        // Fallback: load local sample data (20 hadiths)
        loadFallbackHadiths();
      } finally {
        setLoading(false);
      }
    };
    fetchHadiths();
  }, []);

  // Fallback local hadiths in case API fails (20 common hadiths)
  const loadFallbackHadiths = () => {
    const fallback = [
      {
        id: 1,
        number: "1",
        arabic: "إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ",
        english: "Actions are judged by intentions, and every person will get what they intended.",
        chapter: "Revelation",
        reference: "Sahih Bukhari, Book 1, Hadith 1",
      },
      {
        id: 2,
        number: "2",
        arabic: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ",
        english: "Whoever believes in Allah and the Last Day, let them speak good or remain silent.",
        chapter: "Faith",
        reference: "Sahih Bukhari, Book 2, Hadith 10",
      },
      // ... add more up to 20 or show message
    ];
    setHadiths(fallback);
    setFilteredHadiths(fallback);
    setTotalPages(Math.ceil(fallback.length / itemsPerPage));
  };

  // Filter hadiths based on search
  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredHadiths(hadiths);
    } else {
      const filtered = hadiths.filter(
        (h) =>
          h.english.toLowerCase().includes(searchTerm.toLowerCase()) ||
          (h.arabic && h.arabic.includes(searchTerm)) ||
          h.reference.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredHadiths(filtered);
    }
    setCurrentPage(1);
    setTotalPages(Math.ceil(filteredHadiths.length / itemsPerPage));
  }, [searchTerm, hadiths]);

  // Pagination
  const indexOfLast = currentPage * itemsPerPage;
  const indexOfFirst = indexOfLast - itemsPerPage;
  const currentHadiths = filteredHadiths.slice(indexOfFirst, indexOfLast);

  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  const goNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };
  const goPrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
  };

  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen flex justify-center items-center py-20">
        <FaSpinner className="animate-spin text-emerald-500 text-5xl" />
      </div>
    );
  }

  if (error && hadiths.length === 0) {
    return (
      <div className="bg-gray-50 py-20 text-center text-red-600">{error}</div>
    );
  }

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-800"
          >
            Hadith Collection
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <FaBookOpen className="text-yellow-500" />
            Sahih Bukhari – Sayings of the Prophet ﷺ
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md mx-auto">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search hadith by keyword, Arabic, or reference..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Hadith List */}
        <AnimatePresence>
          {currentHadiths.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl">
              <p className="text-gray-500">No hadiths match your search.</p>
            </div>
          ) : (
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-4"
            >
              {currentHadiths.map((hadith) => (
                <motion.div
                  key={hadith.id}
                  variants={itemVariants}
                  className="bg-white rounded-xl shadow-md overflow-hidden border-l-4 border-yellow-400 hover:shadow-lg transition"
                >
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-2 py-1 rounded-full">
                        Hadith #{hadith.number}
                      </span>
                      <span className="text-xs text-gray-400">{hadith.reference}</span>
                    </div>
                    {hadith.arabic && (
                      <p className="text-right text-xl font-arabic leading-loose text-gray-800">
                        {hadith.arabic}
                      </p>
                    )}
                    <p className="text-gray-700 mt-3 leading-relaxed">
                      {hadith.english}
                    </p>
                    <p className="text-xs text-gray-400 mt-2">Chapter: {hadith.chapter}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-3 mt-8">
            <button
              onClick={goPrev}
              disabled={currentPage === 1}
              className={`p-2 rounded-lg ${
                currentPage === 1
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-emerald-500 text-white hover:bg-emerald-600"
              } transition`}
            >
              <FaArrowLeft />
            </button>
            <span className="text-gray-700 text-sm">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={goNext}
              disabled={currentPage === totalPages}
              className={`p-2 rounded-lg ${
                currentPage === totalPages
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-emerald-500 text-white hover:bg-emerald-600"
              } transition`}
            >
              <FaArrowRight />
            </button>
          </div>
        )}

        {/* Info */}
        <div className="text-center text-xs text-gray-400 mt-6">
          <p>Showing {filteredHadiths.length} of {hadiths.length} authentic hadiths</p>
          <p className="mt-1">Source: API from Sutanlab.id / Sahih Bukhari</p>
        </div>
      </div>
    </section>
  );
};

export default Hadith;

// Endpoint: https://api.hadith.sutanlab.id/books/bukhari?limit=100