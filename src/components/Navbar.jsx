import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX } from "react-icons/fi";
import { FaMosque } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  const navLinks = [
    { name: " হোম ", href: "/" },
    { name: " নামাজ ", href: "/prayers" },
    { name: " কুরআন ", href: "/quran" },
    { name: "হাদিস", href: "/hadith" },
    { name: "জিকির", href: "/jikir" },
    { name: "দুআ", href: "/duas" },
    { name: " কুরআনের বার্তা ", href: "/quran-talks" },
    { name: " ইসলামিক লেকচার ", href: "/lectures" },
   
  ];
 
  // Animation variants
  const mobileMenuVariants = {
    hidden: { opacity: 0, y: -20, transition: { duration: 0.2 } },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
  };

  const linkVariants = {
    hover: { scale: 1.05, color: "#fbbf24" }, // gold
  };

  const buttonVariants = {
    hover: { scale: 1.05, boxShadow: "0px 5px 15px rgba(0,0,0,0.2)" },
    tap: { scale: 0.95 },
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100, damping: 20 }}
      className="bg-green-900 shadow-md sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand */}
          <div className="flex-shrink-0">
            <a href="/" className="flex items-center space-x-2">
              <FaMosque className="text-2xl text-yellow-400" />
              <motion.span
                whileHover={{ scale: 1.02 }}
                className="font-bold text-xl text-white tracking-tight"
              >
                Daily Deen
              </motion.span>
            </a>
            
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                variants={linkVariants}
                whileHover="hover"
                className="text-white px-3 py-2 rounded-md text-sm font-medium transition duration-200"
              >
                {link.name}
              </motion.a>
            ))}
          </div>

          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <motion.button
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-semibold transition shadow-md"
            >
               আরম্ভ করো
            </motion.button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-white hover:text-yellow-400 focus:outline-none transition duration-200"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown with Animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="mobile-menu"
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="md:hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 bg-green-900 shadow-lg rounded-b-lg">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="block text-white hover:text-yellow-400 px-3 py-2 rounded-md text-base font-medium transition duration-200"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-4">
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={closeMenu}
                  className="w-full bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow-md"
                >
                  Get Started
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};
export default Navbar;
// Main App with light gray/white background and animated cards
// const App = () => {
//   const cardVariants = {
//     hidden: { opacity: 0, y: 30 },
//     visible: (i) => ({
//       opacity: 1,
//       y: 0,
//       transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
//     }),
//   };

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <Navbar />

//       <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <motion.div
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.6 }}
//           className="text-center"
//         >
//           <h1 className="text-4xl font-bold text-gray-800 mb-4">
//             Welcome to Your{" "}
//             <span className="text-yellow-500">Daily Deen</span>
//           </h1>
//           <p className="text-lg text-gray-600 mb-8">
//             Strengthen your faith with prayers, Quran, hadith, and daily duas.
//           </p>
//           <div className="flex justify-center gap-4">
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-medium shadow-md"
//             >
//               Start Your Journey
//             </motion.button>
//             <motion.button
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//               className="border-2 border-emerald-500 text-emerald-600 hover:bg-emerald-50 px-6 py-3 rounded-lg font-medium transition"
//             >
//               Learn More
//             </motion.button>
//           </div>
//         </motion.div>

//         {/* Cards with gold highlights */}
//         <div className="mt-16 grid md:grid-cols-3 gap-6">
//           {[
//             { title: "Prayer Times", desc: "Stay connected with accurate salah timings." },
//             { title: "Daily Quran Verse", desc: "Reflect on the words of Allah every day." },
//             { title: "Authentic Duas", desc: "Learn prophetic supplications for all occasions." },
//           ].map((card, index) => (
//             <motion.div
//               key={card.title}
//               custom={index}
//               initial="hidden"
//               animate="visible"
//               variants={cardVariants}
//               whileHover={{ y: -8, transition: { duration: 0.2 } }}
//               className="bg-white p-6 rounded-xl shadow-md border-t-4 border-yellow-400 hover:shadow-lg transition-all"
//             >
//               <h3 className="text-xl font-semibold text-gray-800">{card.title}</h3>
//               <p className="text-gray-600 mt-2">{card.desc}</p>
//             </motion.div>
//           ))}
//         </div>
//       </main>
//     </div>
//   );
// };

