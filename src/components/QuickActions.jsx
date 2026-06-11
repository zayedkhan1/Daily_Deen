import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FaCompass,
  FaMoon,
  FaPrayingHands,
  FaQuran,
  FaMosque,
  FaClock,
  FaPlus,
  FaMinus,
  FaUndo,
} from "react-icons/fa";
import { RiAlarmAddFill } from "react-icons/ri";

const QuickActions = () => {
  // ---------- Qibla Direction State ----------
  const [qiblaDirection, setQiblaDirection] = useState(null);
  const [compassPermission, setCompassPermission] = useState(false);

  // ---------- Ramadan Countdown ----------
  const [ramadanDaysLeft, setRamadanDaysLeft] = useState(null);

  // ---------- Quick Tasbih State ----------
  const [tasbihCount, setTasbihCount] = useState(0);
  const [tasbihTarget] = useState(33);

  // ---------- Dua of the Day ----------
  const duas = [
    {
      text: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
      translation: "Our Lord, give us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",
      source: "Quran 2:201",
    },
    {
      text: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ",
      translation: "O Allah, I ask You for forgiveness and well-being in this world and the Hereafter.",
      source: "Ibn Majah",
    },
    {
      text: "حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
      translation: "Allah is sufficient for me. There is no deity except Him. In Him I put my trust, and He is the Lord of the Mighty Throne.",
      source: "Quran 9:129",
    },
    {
      text: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
      translation: "My Lord, expand for me my chest and ease for me my task.",
      source: "Quran 20:25-26",
    },
  ];
  const [duaOfDay, setDuaOfDay] = useState(null);

  // ---------- Next Prayer (quick) ----------
  const [nextPrayerName, setNextPrayerName] = useState("Fajr");
  const [nextPrayerTime, setNextPrayerTime] = useState("05:30 AM");

  // ---------- Helper: Qibla (simulated with device orientation if available) ----------
  useEffect(() => {
    if (window.DeviceOrientationEvent) {
      // For simplicity, we provide a fixed direction (Makkah from a typical location)
      // Real app would use geolocation + calculate bearing. Here we show a demo.
      setQiblaDirection("Approx. Southeast");
      setCompassPermission(true);
    } else {
      setQiblaDirection("Use compass / map");
    }
  }, []);

  // ---------- Ramadan Countdown (based on expected date 2026: approx April 17) ----------
  useEffect(() => {
    const ramadan2026Start = new Date(2026, 3, 17); // April 17, 2026 (approx)
    const today = new Date();
    const diffTime = ramadan2026Start - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (diffDays > 0) {
      setRamadanDaysLeft(diffDays);
    } else if (diffDays === 0) {
      setRamadanDaysLeft("Today!");
    } else {
      setRamadanDaysLeft(`Passed (${Math.abs(diffDays)} days ago)`);
    }
  }, []);

  // ---------- Dua of the day (random, changes daily) ----------
  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    const storedDua = localStorage.getItem(`dua_${today}`);
    if (storedDua) {
      setDuaOfDay(JSON.parse(storedDua));
    } else {
      const randomIndex = Math.floor(Math.random() * duas.length);
      const selected = duas[randomIndex];
      setDuaOfDay(selected);
      localStorage.setItem(`dua_${today}`, JSON.stringify(selected));
    }
  }, []);

  // ---------- Simulated next prayer (static for demo) ----------
  useEffect(() => {
    // In a real app, you'd fetch from API. Here just a placeholder.
    const prayerTimes = [
      { name: "Fajr", time: "05:30 AM" },
      { name: "Dhuhr", time: "12:45 PM" },
      { name: "Asr", time: "04:10 PM" },
      { name: "Maghrib", time: "06:35 PM" },
      { name: "Isha", time: "08:00 PM" },
    ];
    const now = new Date();
    const currentHour = now.getHours();
    const currentMin = now.getMinutes();
    let next = prayerTimes[0];
    for (let p of prayerTimes) {
      const [hour, minute] = p.time.split(/[ :]/);
      let hourNum = parseInt(hour);
      const minuteNum = parseInt(minute);
      const isPM = p.time.includes("PM") && hourNum !== 12;
      if (isPM) hourNum += 12;
      const timeMinutes = hourNum * 60 + minuteNum;
      const currentMinutes = currentHour * 60 + currentMin;
      if (timeMinutes > currentMinutes) {
        next = p;
        break;
      }
    }
    setNextPrayerName(next.name);
    setNextPrayerTime(next.time);
  }, []);

  // ---------- Quick Tasbih functions ----------
  const incrementTasbih = () => {
    setTasbihCount((prev) => Math.min(prev + 1, tasbihTarget));
  };
  const decrementTasbih = () => {
    setTasbihCount((prev) => Math.max(prev - 1, 0));
  };
  const resetTasbih = () => setTasbihCount(0);

  // Animation variants for cards
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.05, duration: 0.4 },
    }),
  };

  return (
    <section className="bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-gray-800"
          >
            Quick Actions
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3">Spiritual tools at your fingertips</p>
        </div>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* 1. Qibla Direction */}
          <motion.div
            custom={0}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-xl shadow-md p-5 border-t-4 border-yellow-400 hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3 mb-3">
              <FaCompass className="text-emerald-500 text-2xl" />
              <h3 className="font-semibold text-gray-800 text-lg">Qibla Direction</h3>
            </div>
            <div className="text-center py-2">
              {qiblaDirection ? (
                <p className="text-2xl font-bold text-emerald-600">{qiblaDirection}</p>
              ) : (
                <p className="text-gray-500">Enable compass</p>
              )}
            </div>
            <p className="text-xs text-gray-400 mt-2">Point your device SE for Makkah (approx).</p>
          </motion.div>

          {/* 2. Ramadan Countdown */}
          <motion.div
            custom={1}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-xl shadow-md p-5 border-t-4 border-yellow-400 hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3 mb-3">
              <RiAlarmAddFill className="text-emerald-500 text-2xl" />
              <h3 className="font-semibold text-gray-800 text-lg">Ramadan 2026</h3>
            </div>
            <div className="text-center py-2">
              {ramadanDaysLeft !== null && (
                <p className="text-2xl font-bold text-emerald-600">
                  {typeof ramadanDaysLeft === "number" ? `${ramadanDaysLeft} days` : ramadanDaysLeft}
                </p>
              )}
            </div>
            <p className="text-xs text-gray-400 mt-2">Expected start: ~April 17, 2026</p>
          </motion.div>

          {/* 3. Quick Tasbih */}
          <motion.div
            custom={2}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-xl shadow-md p-5 border-t-4 border-yellow-400 hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3 mb-3">
              <FaPrayingHands className="text-emerald-500 text-2xl" />
              <h3 className="font-semibold text-gray-800 text-lg">Quick Tasbih</h3>
            </div>
            <div className="text-center">
              <span className="text-4xl font-bold text-gray-800">{tasbihCount}</span>
              <span className="text-gray-500"> / {tasbihTarget}</span>
            </div>
            <div className="flex justify-center gap-4 mt-3">
              <button
                onClick={decrementTasbih}
                className="bg-gray-200 hover:bg-gray-300 p-2 rounded-full transition"
              >
                <FaMinus />
              </button>
              <button
                onClick={incrementTasbih}
                className="bg-emerald-500 hover:bg-emerald-600 text-white p-3 rounded-full shadow-md transition"
              >
                <FaPlus />
              </button>
              <button
                onClick={resetTasbih}
                className="bg-gray-200 hover:bg-gray-300 p-2 rounded-full transition"
              >
                <FaUndo />
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-2">Tap + to count your dhikr</p>
          </motion.div>

          {/* 4. Dua of the Day */}
          <motion.div
            custom={3}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-xl shadow-md p-5 border-t-4 border-yellow-400 hover:shadow-lg transition lg:col-span-2"
          >
            <div className="flex items-center gap-3 mb-3">
              <FaQuran className="text-emerald-500 text-2xl" />
              <h3 className="font-semibold text-gray-800 text-lg">Dua of the Day</h3>
            </div>
            {duaOfDay && (
              <>
                <p className="text-right text-xl font-arabic text-gray-800 leading-loose">
                  {duaOfDay.text}
                </p>
                <p className="text-gray-600 text-sm mt-2 italic">"{duaOfDay.translation}"</p>
                <p className="text-xs text-gray-400 mt-1">— {duaOfDay.source}</p>
              </>
            )}
          </motion.div>

          {/* 5. Next Prayer Reminder */}
          <motion.div
            custom={4}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-xl shadow-md p-5 border-t-4 border-yellow-400 hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3 mb-3">
              <FaClock className="text-emerald-500 text-2xl" />
              <h3 className="font-semibold text-gray-800 text-lg">Next Prayer</h3>
            </div>
            <div className="text-center py-2">
              <p className="text-2xl font-bold text-emerald-600">{nextPrayerName}</p>
              <p className="text-gray-500 text-sm">{nextPrayerTime}</p>
            </div>
            <p className="text-xs text-gray-400 mt-2">Approximate timings (update with your location)</p>
          </motion.div>

          {/* 6. Nearby Mosques (simulated) */}
          <motion.div
            custom={5}
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="bg-white rounded-xl shadow-md p-5 border-t-4 border-yellow-400 hover:shadow-lg transition"
          >
            <div className="flex items-center gap-3 mb-3">
              <FaMosque className="text-emerald-500 text-2xl" />
              <h3 className="font-semibold text-gray-800 text-lg">Nearby Mosques</h3>
            </div>
            <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2 rounded-lg font-medium transition shadow-md">
              Find Mosques
            </button>
            <p className="text-xs text-gray-400 mt-2">Enable location to see nearby Islamic centers</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default QuickActions;