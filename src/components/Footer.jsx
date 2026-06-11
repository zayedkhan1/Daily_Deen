import React from "react";
import { motion } from "framer-motion";
import { FaMosque, FaHeart } from "react-icons/fa";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <footer className="bg-green-900 text-white pt-12 pb-6 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-8 border-b border-green-800">
          {/* Brand & About */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
          >
            <div className="flex items-center space-x-2 mb-4">
              <FaMosque className="text-yellow-400 text-2xl" />
              <span className="font-bold text-xl tracking-tight">Daily Deen</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Strengthening your faith with authentic Islamic content – prayer
              times, Quran, hadith, and daily duas.
            </p>
            <div className="flex space-x-4 mt-4">
              <a
                href="#"
                className="text-gray-300 hover:text-yellow-400 transition duration-200"
                aria-label="Facebook"
              >
                <FaFacebookF size={18} />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-yellow-400 transition duration-200"
                aria-label="Twitter"
              >
                <FaTwitter size={18} />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-yellow-400 transition duration-200"
                aria-label="Instagram"
              >
                <FaInstagram size={18} />
              </a>
              <a
                href="#"
                className="text-gray-300 hover:text-yellow-400 transition duration-200"
                aria-label="YouTube"
              >
                <FaYoutube size={18} />
              </a>
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-yellow-400 pl-3">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {["Home", "Prayers", "Quran", "Hadith", "Duas"].map((item) => (
                <li key={item}>
                  <a
                    href={`/${item.toLowerCase()}`}
                    className="text-gray-300 hover:text-emerald-400 transition duration-200 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ delay: 0.2 }}
          >
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-yellow-400 pl-3">
              Resources
            </h3>
            <ul className="space-y-2">
              {[
                "Islamic Calendar",
                "Quran Tafsir",
                "99 Names of Allah",
                "Islamic Blog",
                "FAQ",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-gray-300 hover:text-emerald-400 transition duration-200 text-sm"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInUp}
            transition={{ delay: 0.3 }}
          >
            <h3 className="text-lg font-semibold mb-4 border-l-4 border-yellow-400 pl-3">
              Get in Touch
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <FaMapMarkerAlt className="text-yellow-400 mt-0.5" />
                <span className="text-gray-300 text-sm">123 Islamic St, Deen City, DC 12345</span>
              </li>
              <li className="flex items-center space-x-3">
                <FaEnvelope className="text-yellow-400" />
                <a href="mailto:support@dailydeen.com" className="text-gray-300 hover:text-emerald-400 text-sm">
                  support@dailydeen.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <FaPhoneAlt className="text-yellow-400" />
                <a href="tel:+1234567890" className="text-gray-300 hover:text-emerald-400 text-sm">
                  +1 (234) 567-890
                </a>
              </li>
            </ul>
            {/* CTA button (emerald) */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-semibold transition shadow-md w-full md:w-auto"
            >
              Subscribe to Newsletter
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>
            &copy; {currentYear} Daily Deen. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-2 md:mt-0">
            <a href="#" className="hover:text-yellow-400 transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-yellow-400 transition">
              Terms of Use
            </a>
            <div className="flex items-center space-x-1">
              <span>Made with</span>
              <FaHeart className="text-red-400 text-xs" />
              <span>for the Ummah</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;