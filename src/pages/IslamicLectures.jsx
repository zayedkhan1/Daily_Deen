import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaUserCircle,
  FaSearch,
  FaYoutube,
  FaHeart,
  FaClock,
} from "react-icons/fa";

const IslamicLectures = () => {
  // Dummy video data (replace with real API data later)
  const videosData = [
    // Mizanur Rahman Azhari
    {
      id: 1,
      title: "মিজানুর রহমান আজহারী সেরা ওয়াজ ২০২৬",
      videoId: "pXjOxNIKGKo",
      thumbnail: "https://img.youtube.com/vi/pXjOxNIKGKo/hqdefault.jpg",
      lecturer: "Mizanur Rahman Azhari",
      category: "Spiritual",
      duration: "1:15:04",
      views: "5.2M",
      date: "2026-01-26",
    },
    {
      id: 2,
      title: "আজহারীর চাঞ্চল্যকর তথ্য সৎ নেতার অভাব",
      videoId: "juyzaRzdd7A",
      thumbnail: "https://img.youtube.com/vi/juyzaRzdd7A/hqdefault.jpg",
      lecturer: "Mizanur Rahman Azhari",
      category: "Social",
      duration: "45:22",
      views: "1.8M",
      date: "2026-02-15",
    },
    // Abu Tawha Muhammad Adnan
    {
      id: 3,
      title: "জীবন পরিবর্তন করা সেরা ওয়াজ | আবু ত্বহা মোহাম্মদ আদনান",
      videoId: "SLcAXSj-VYo",
      thumbnail: "https://img.youtube.com/vi/SLcAXSj-VYo/hqdefault.jpg",
      lecturer: "Abu Tawha Muhammad Adnan",
      category: "Motivational",
      duration: "1:22:15",
      views: "2.1M",
      date: "2026-02-10",
    },
   
    // Shaikh Ahmadullah
    {
      id: 5,
      title: "যে আমলের মাধ্যমে বদলে গেলো ব্যবসায়ীর জীবন | শায়খ আহমাদুল্লাহ",
      videoId: "FeEqSbMdyL4",
      thumbnail: "https://img.youtube.com/vi/FeEqSbMdyL4/hqdefault.jpg",
      lecturer: "Shaikh Ahmadullah",
      category: "Business",
      duration: "55:08",
      views: "1.2M",
      date: "2026-03-04",
    },
 
    // Dr. Abu Bakr Muhammad Zakaria
    {
      id: 7,
      title: "মৃত্যুর পর আত্মার অবস্থান | ড. আবু বকর মুহাম্মাদ যাকারিয়া",
      videoId: "7Qp2eD9C1wU",
      thumbnail: "https://img.youtube.com/vi/7Qp2eD9C1wU/hqdefault.jpg",
      lecturer: "Dr. Abu Bakr Muhammad Zakaria",
      category: "Spiritual",
      duration: "38:15",
      views: "850K",
      date: "2026-02-20",
    },
    // Dr. Khandaker Abdullah Jahangir
    {
      id: 8,
      title: "বলছেন সত্য কিন্তু হচ্ছে গোনাহ | ড. খোন্দকার আব্দুল্লাহ জাহাঙ্গীর",
      videoId: "MDeSuHDjYuw",
      thumbnail: "https://img.youtube.com/vi/MDeSuHDjYuw/hqdefault.jpg",
      lecturer: "Dr. Khandaker Abdullah Jahangir",
      category: "Social",
      duration: "42:18",
      views: "215K",
      date: "2024-02-02",
    },
  
    // Add more videos as needed
  ];

  const categories = [
    "All",
    ...new Set(videosData.map((video) => video.category)),
  ];
  const lecturers = [
    "All",
    ...new Set(videosData.map((video) => video.lecturer)),
  ];

  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLecturer, setActiveLecturer] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredVideos, setFilteredVideos] = useState(videosData);
  const [favorites, setFavorites] = useState(new Set());
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Filter videos based on category, lecturer, and search
  useEffect(() => {
    let filtered = videosData;

    if (activeCategory !== "All") {
      filtered = filtered.filter(
        (video) => video.category === activeCategory
      );
    }

    if (activeLecturer !== "All") {
      filtered = filtered.filter(
        (video) => video.lecturer === activeLecturer
      );
    }

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (video) =>
          video.title.toLowerCase().includes(query) ||
          video.lecturer.toLowerCase().includes(query)
      );
    }

    setFilteredVideos(filtered);
  }, [activeCategory, activeLecturer, searchQuery]);

  // Toggle favorite
  const toggleFavorite = (videoId) => {
    const newFavorites = new Set(favorites);
    if (newFavorites.has(videoId)) {
      newFavorites.delete(videoId);
    } else {
      newFavorites.add(videoId);
    }
    setFavorites(newFavorites);
  };

  // Format date to readable string
  const formatDate = (dateString) => {
    const options = { year: "numeric", month: "short", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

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
            Islamic Lectures
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <FaYoutube className="text-yellow-500" />
            Inspiring talks from top Bangladeshi scholars
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-6 max-w-md mx-auto">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title or lecturer..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          {/* Category Filter */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3 py-1 rounded-full text-sm transition ${
                    activeCategory === category
                      ? "bg-emerald-500 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Lecturer Filter */}
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Lecturer
            </label>
            <div className="flex flex-wrap gap-2">
              {lecturers.map((lecturer) => (
                <button
                  key={lecturer}
                  onClick={() => setActiveLecturer(lecturer)}
                  className={`px-3 py-1 rounded-full text-sm transition ${
                    activeLecturer === lecturer
                      ? "bg-emerald-500 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                  }`}
                >
                  {lecturer}
                </button>
              ))}
            </div>
          </div>
        </div>
{selectedVideo && (
  <div className="mb-8">
    <div className="bg-black rounded-xl overflow-hidden">
      <iframe
        width="100%"
        height="400"
        src={`https://www.youtube.com/embed/${selectedVideo.videoId}`}
        title={selectedVideo.title}
        allowFullScreen
      ></iframe>
    </div>

    <div className="flex justify-between items-center mt-2">
      <h3 className="font-bold">{selectedVideo.title}</h3>
      <button
        onClick={() => setSelectedVideo(null)}
        className="text-red-500 font-bold"
      >
        Close
      </button>
    </div>
  </div>
)}
        {/* Video Grid */}
        {filteredVideos.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl">
            <p className="text-gray-500">No videos found. Try adjusting your filters.</p>
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence>
              {filteredVideos.map((video) => (
                <motion.div
                  key={video.id}
                  variants={cardVariants}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden border-t-4 border-yellow-400 hover:shadow-xl transition"
                >
                  {/* YouTube Thumbnail */}
                  <div className="relative group cursor-pointer">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-48 object-cover"
                    />
                    <div
                      className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-40 transition flex items-center justify-center"
                    //   onClick={() =>
                    //     window.open(
                    //       `https://www.youtube.com/watch?v=${video.videoId}`,
                    //       "_blank"
                    //     )
                    //   }
                    onClick={() => setSelectedVideo(video)}
                    >
                      <FaYoutube className="text-white text-5xl opacity-0 group-hover:opacity-100 transition" />
                    </div>
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-xs px-2 py-1 rounded">
                      {video.duration}
                    </div>
                  </div>

                  <div className="p-5">
                    <h3 className="font-bold text-gray-800 text-lg mb-2 line-clamp-2">
                      {video.title}
                    </h3>
                    <div className="flex items-center gap-2 text-gray-500 text-sm mb-3">
                      <FaUserCircle />
                      <span>{video.lecturer}</span>
                      <span className="mx-1">•</span>
                      <span>{video.category}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
                      <div className="flex items-center gap-1">
                        <FaClock />
                        <span>{formatDate(video.date)}</span>
                      </div>
                      <div>{video.views} views</div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                      <a
                        href={`https://www.youtube.com/watch?v=${video.videoId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-medium text-center transition shadow-md"
                      >
                        Watch on YouTube
                      </a>
                      <button
                        onClick={() => toggleFavorite(video.id)}
                        className={`p-2 rounded-lg transition ${
                          favorites.has(video.id)
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                        }`}
                      >
                        <FaHeart />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Featured YouTube Channel Section */}
        <div className="mt-12 bg-white rounded-xl shadow-md p-6 border-l-4 border-yellow-400">
          <h3 className="font-bold text-gray-800 text-lg mb-4 flex items-center gap-2">
            <FaYoutube className="text-red-600" />
            Popular Bengali Islamic YouTube Channels
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                name: "Mizanur Rahman Azhari",
                url: "https://www.youtube.com/@DrMizanurRahmanAzhariChannel",
              },
              {
                name: "Taw Haa Tv (Abu Tawha Adnan)",
                url: "https://www.youtube.com/tawhaatv",
              },
              {
                name: "Shaikh Ahmadullah Official",
                url: "https://www.youtube.com/@sheikhahmadullahofficial",
              },
              {
                name: "Professor Dr. Abubakar Zakaria",
                url: "https://www.youtube.com/channel/UCsdrsrt-_eB_x3R85GVqwVQ",
              },
            ].map((channel, idx) => (
              <a
                key={idx}
                href={channel.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 text-sm font-medium"
              >
                <FaYoutube className="text-red-500" />
                {channel.name}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default IslamicLectures;