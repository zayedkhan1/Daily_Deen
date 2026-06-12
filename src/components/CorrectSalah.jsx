// components/CorrectSalah.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FaPrayingHands,
  FaUserCheck,
  FaMosque,
  FaYoutube,
  FaInfoCircle,
} from 'react-icons/fa';

const CorrectSalah = () => {
  // Dummy YouTube video IDs (replace with actual tutorial video IDs)
  // These videos are placeholder educational content about Salah.
  const videos = [
    {
      id: 1,
      title: 'How to Pray Salah (Step by Step) -Mizanur Rahman Azhari',
      videoId: 'wDuIh2e9Du8',
      description: 'Complete guide to performing prayer | part-1',
    },
    {
      id: 2,
      title: 'How to Pray Salah (Step by Step) -Mizanur Rahman Azhari',
      videoId: 'VlgVWYnUEYA', // dummy ID – replace with real tutorial
      description: 'Complete guide to performing prayer | part-2',
    },
    {
      id: 3,
      title: 'Namaj If missed with Emam -Ahmadullah',
      videoId: 'ExBvwKgMFmw',
      description: 'Learn the proper way to make up missed prayers',
    },
   
    
  ];

  const [activeVideo, setActiveVideo] = useState(videos[0]);

  // Steps of Salah (simplified)
  const salahSteps = [
    {
      step: 1,
      title: 'Make Intention (Niyyah)',
      description:
        'Silently intend in your heart which prayer you are about to perform (e.g., Fajr, Dhuhr).',
      icon: <FaPrayingHands />,
    },
    {
      step: 2,
      title: 'Takbiratul Ihram (Starting Takbir)',
      description:
        'Raise your hands to your ears and say "Allahu Akbar" (Allah is the Greatest).',
      icon: <FaUserCheck />,
    },
    {
      step: 3,
      title: 'Recite Surah Al-Fatihah',
      description:
        'Stand with hands folded and recite Surah Al-Fatihah, followed by another short surah.',
      icon: <FaMosque />,
    },
    {
      step: 4,
      title: 'Ruku (Bowing)',
      description:
        'Bow down, keeping back straight, hands on knees, and say "Subhana Rabbiyal Adheem" three times.',
      icon: <FaPrayingHands />,
    },
    {
      step: 5,
      title: 'Sujud (Prostration)',
      description:
        'Prostrate with forehead, nose, palms, knees, and toes touching the ground. Say "Subhana Rabbiyal A‘la" three times.',
      icon: <FaMosque />,
    },
    {
      step: 6,
      title: 'Tashahhud (Sitting)',
      description:
        'After two rak‘ahs, sit and recite the Tashahhud. Then stand up for remaining rak‘ahs.',
      icon: <FaUserCheck />,
    },
    {
      step: 7,
      title: 'Taslim (Ending)',
      description:
        'End the prayer by turning your head to the right and saying "Assalamu alaikum wa rahmatullah", then to the left.',
      icon: <FaPrayingHands />,
    },
  ];

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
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
            Correct Way to Perform Salah
          </motion.h2>
          <div className="w-24 h-1 bg-emerald-500 mx-auto mt-3 rounded-full" />
          <p className="text-gray-600 mt-3 flex items-center justify-center gap-2">
            <FaPrayingHands className="text-yellow-500" />
            Step-by-step guide with video references
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* LEFT COLUMN: Steps List */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border-t-4 border-yellow-400">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-5 py-3 border-b">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <FaInfoCircle className="text-emerald-600" />
                  Step-by-Step Guide
                </h3>
              </div>
              <div className="p-4 max-h-[500px] overflow-y-auto">
                {salahSteps.map((step) => (
                  <motion.div
                    key={step.step}
                    variants={itemVariants}
                    className="mb-6 last:mb-0 border-l-4 border-emerald-200 pl-4 hover:border-emerald-500 transition"
                  >
                    <div className="flex items-center gap-2 text-emerald-600 text-lg font-semibold">
                      {step.icon}
                      <span className="text-gray-700">
                        {step.step}. {step.title}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mt-1 ml-6">
                      {step.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Video Tutorials */}
          <div className="lg:w-1/2">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border-t-4 border-yellow-400">
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 px-5 py-3 border-b">
                <h3 className="font-bold text-gray-800 flex items-center gap-2">
                  <FaYoutube className="text-red-500" />
                  Video Tutorials
                </h3>
              </div>
              <div className="p-4">
                {/* Video Player */}
                <div className="aspect-w-16 aspect-h-9 mb-4 rounded-lg overflow-hidden shadow-md">
                  <iframe
                    src={`https://www.youtube.com/embed/${activeVideo.videoId}`}
                    title={activeVideo.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full"
                  ></iframe>
                </div>
                <div className="mb-4">
                  <h4 className="font-bold text-gray-800 text-lg">
                    {activeVideo.title}
                  </h4>
                  <p className="text-gray-600 text-sm">
                    {activeVideo.description}
                  </p>
                </div>

                {/* Video Thumbnails List */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                  {videos.map((video) => (
                    <button
                      key={video.id}
                      onClick={() => setActiveVideo(video)}
                      className={`text-left p-2 rounded-lg transition ${
                        activeVideo.id === video.id
                          ? 'bg-emerald-100 ring-2 ring-emerald-500'
                          : 'bg-gray-50 hover:bg-gray-100'
                      }`}
                    >
                      <div className="relative">
                        <img
                          src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
                          alt={video.title}
                          className="w-full rounded-md"
                        />
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition bg-black/50 rounded-md">
                          <FaYoutube className="text-white text-2xl" />
                        </div>
                      </div>
                      <p className="text-xs font-medium text-gray-700 mt-1 line-clamp-2">
                        {video.title}
                      </p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Resource Note */}
        <div className="mt-10 bg-white rounded-xl shadow-md p-5 border-l-4 border-yellow-400">
          <p className="text-gray-700 text-sm">
            <span className="font-semibold">Note:</span> The videos shown are
            for educational purposes. For a complete and authentic guide,
            consult a qualified scholar or refer to the{' '}
            <a
              href="https://sunnah.com/bukhari"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-600 hover:underline"
            >
              authentic Hadith collections
            </a>
            . The method described follows the Hanafi school; slight
            differences exist among the four schools of thought.
          </p>
        </div>
      </div>
    </section>
  );
};

export default CorrectSalah;