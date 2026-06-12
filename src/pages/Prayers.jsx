import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FaSun,
  FaCloudSun,
  FaCloud,
  FaMoon,
  FaStar,
  FaMapMarkerAlt,
  FaSearch,
  FaSpinner,
  FaBell,
  FaClock,
} from "react-icons/fa";
import CorrectSalah from "../components/CorrectSalah";

const Prayers = () => {
  const [prayerTimes, setPrayerTimes] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [city, setCity] = useState("Makkah");
  const [country, setCountry] = useState("Saudi Arabia");
  const [searchInput, setSearchInput] = useState("");
  const [nextPrayer, setNextPrayer] = useState(null);
  const [countdown, setCountdown] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [hijriDate, setHijriDate] = useState("");
  const [usingGeolocation, setUsingGeolocation] = useState(false);

  // Prayer names mapping
  const prayerNames = {
    Fajr: "Fajr",
    Dhuhr: "Dhuhr",
    Asr: "Asr",
    Maghrib: "Maghrib",
    Isha: "Isha",
  };

  const prayerIcons = {
    Fajr: <FaSun className="text-yellow-500" />,
    Dhuhr: <FaCloudSun className="text-emerald-500" />,
    Asr: <FaCloud className="text-blue-500" />,
    Maghrib: <FaMoon className="text-orange-500" />,
    Isha: <FaStar className="text-indigo-500" />,
  };

  // Fetch prayer times based on city/country
  const fetchPrayerTimes = useCallback(async (cityName, countryName) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.aladhan.com/v1/timingsByCity?city=${encodeURIComponent(
          cityName
        )}&country=${encodeURIComponent(countryName)}&method=2`
      );
      const data = await response.json();
      if (data.code === 200) {
        const timings = data.data.timings;
        const readableDate = data.data.date.readable;
        const hijri = data.data.date.hijri.date;
        setPrayerTimes(timings);
        setCurrentDate(readableDate);
        setHijriDate(hijri);
      } else {
        setError("Could not fetch prayer times for this location.");
        setPrayerTimes(null);
      }
    } catch (err) {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch prayer times using coordinates (geolocation)
  const fetchPrayerTimesByCoords = useCallback(async (lat, lon) => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        `https://api.aladhan.com/v1/timings?latitude=${lat}&longitude=${lon}&method=2`
      );
      const data = await response.json();
      if (data.code === 200) {
        const timings = data.data.timings;
        const readableDate = data.data.date.readable;
        const hijri = data.data.date.hijri.date;
        setPrayerTimes(timings);
        setCurrentDate(readableDate);
        setHijriDate(hijri);
      } else {
        setError("Could not fetch prayer times for your location.");
      }
    } catch (err) {
      setError("Geolocation error. Please search manually.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Get user's current location
  const getCurrentLocation = () => {
    setUsingGeolocation(true);
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setUsingGeolocation(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fetchPrayerTimesByCoords(latitude, longitude);
        setUsingGeolocation(false);
      },
      (err) => {
        setError("Unable to retrieve your location. Please search manually.");
        setUsingGeolocation(false);
        // Fallback to default city
        fetchPrayerTimes(city, country);
      }
    );
  };

  // Handle manual search
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchInput.trim()) {
      const [cityPart, countryPart] = searchInput.split(",").map((s) => s.trim());
      if (countryPart) {
        setCity(cityPart);
        setCountry(countryPart);
        fetchPrayerTimes(cityPart, countryPart);
      } else {
        setCity(searchInput);
        fetchPrayerTimes(searchInput, country);
      }
      setSearchInput("");
    }
  };

  // Determine next prayer and countdown
  useEffect(() => {
    if (!prayerTimes) return;

    const now = new Date();
    const currentTime = now.getHours() * 60 + now.getMinutes();

    // Convert prayer times to minutes
    const prayers = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
    const prayerMinutes = prayers.map((prayer) => {
      const timeStr = prayerTimes[prayer];
      const [hours, minutes] = timeStr.split(":").map(Number);
      return hours * 60 + minutes;
    });

    // Find next prayer
    let nextIndex = -1;
    for (let i = 0; i < prayerMinutes.length; i++) {
      if (prayerMinutes[i] > currentTime) {
        nextIndex = i;
        break;
      }
    }
    // If no prayer found today, take first prayer of tomorrow
    if (nextIndex === -1) {
      nextIndex = 0;
    }

    const nextPrayerName = prayers[nextIndex];
    const nextPrayerTimeMin = prayerMinutes[nextIndex];
    let diff = nextPrayerTimeMin - currentTime;
    if (diff < 0) diff += 24 * 60;

    const hoursLeft = Math.floor(diff / 60);
    const minutesLeft = diff % 60;
    setCountdown(`${hoursLeft}h ${minutesLeft}m`);
    setNextPrayer(nextPrayerName);

    // Update countdown every second
    const timer = setInterval(() => {
      const now2 = new Date();
      const currentTime2 = now2.getHours() * 60 + now2.getMinutes();
      let diff2 = nextPrayerTimeMin - currentTime2;
      if (diff2 < 0) diff2 += 24 * 60;
      const h = Math.floor(diff2 / 60);
      const m = diff2 % 60;
      setCountdown(`${h}h ${m}m`);
    }, 1000);

    return () => clearInterval(timer);
  }, [prayerTimes]);

  // Initial load with geolocation attempt
  useEffect(() => {
    getCurrentLocation();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header with gradient accent */}
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-800"
          >
            Prayer Times
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full"></div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 mt-3 max-w-md mx-auto"
          >
            Accurate salah timings for your location
          </motion.p>
        </div>

        {/* Search and location controls */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <form onSubmit={handleSearch} className="flex gap-2 flex-1 max-w-md">
            <div className="relative flex-1">
              <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="City, Country (e.g., London, UK)"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
              />
            </div>
            <button
              type="submit"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg transition shadow-md"
            >
              Search
            </button>
          </form>
          <button
            onClick={getCurrentLocation}
            disabled={usingGeolocation}
            className="flex items-center justify-center gap-2 bg-white border border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-4 py-2 rounded-lg transition shadow-sm disabled:opacity-50"
          >
            {usingGeolocation ? (
              <FaSpinner className="animate-spin" />
            ) : (
              <FaMapMarkerAlt />
            )}
            My Location
          </button>
        </div>

        {/* Loading and Error states */}
        {loading && (
          <div className="flex justify-center py-12">
            <FaSpinner className="animate-spin text-emerald-500 text-4xl" />
          </div>
        )}

        {error && (
          <div className="text-center bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg max-w-lg mx-auto">
            {error}
          </div>
        )}

        {/* Main Prayer Times Display */}
        {prayerTimes && !loading && (
          <AnimatePresence>
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="space-y-6"
            >
              {/* Date and Hijri */}
              <div className="text-center bg-white rounded-xl shadow-md p-4 max-w-md mx-auto border-t-4 border-yellow-400">
                <p className="text-gray-700 font-semibold">{currentDate}</p>
                <p className="text-sm text-emerald-600">{hijriDate}</p>
              </div>

              {/* Next Prayer Highlight Card */}
              {nextPrayer && (
                <motion.div
                  variants={itemVariants}
                  className="bg-gradient-to-r from-green-800 to-green-900 rounded-2xl shadow-xl p-6 text-white text-center"
                >
                  <div className="flex items-center justify-center gap-3 mb-2">
                    <FaBell className="text-yellow-400 text-xl animate-pulse" />
                    <h3 className="text-xl font-semibold">Next Prayer</h3>
                  </div>
                  <p className="text-4xl font-bold text-yellow-400 mb-2">
                    {nextPrayer}
                  </p>
                  <div className="flex items-center justify-center gap-2 text-lg">
                    <FaClock />
                    <span className="font-mono text-2xl">{countdown}</span>
                  </div>
                  <p className="text-sm opacity-90 mt-2">
                    {prayerTimes[nextPrayer]}
                  </p>
                </motion.div>
              )}

              {/* Prayer Times Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {Object.entries(prayerNames).map(([key, name]) => (
                  <motion.div
                    key={key}
                    variants={itemVariants}
                    whileHover={{ y: -4 }}
                    className={`bg-white rounded-xl shadow-md p-4 text-center transition-all ${
                      nextPrayer === name
                        ? "ring-2 ring-yellow-400 shadow-lg"
                        : "hover:shadow-lg"
                    }`}
                  >
                    <div className="flex justify-center text-2xl mb-2">
                      {prayerIcons[key]}
                    </div>
                    <h4 className="font-bold text-gray-800 text-lg">{name}</h4>
                    <p className="text-emerald-600 font-semibold text-xl mt-1">
                      {prayerTimes[key]}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Additional info */}
              <p className="text-center text-xs text-gray-500 mt-6">
                * Prayer times are based on your selected city/method. For
                precise timings, consult your local mosque.
              </p>
            </motion.div>
          </AnimatePresence>
        )}
      </div>


         <CorrectSalah></CorrectSalah>

    </section>
  );
};

export default Prayers;