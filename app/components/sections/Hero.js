"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { fadeInUp } from "@/components/ui/animations";
import Button from "@/components/ui/Button";

export default function Hero() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "الرئيسية", href: "#hero" },
    { label: "عنا", href: "#about" },
    { label: "الخدمات", href: "#services" },
    { label: "التواصل", href: "#contact" },
  ];

  const scrollToSection = (href) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ============ NAVBAR ============ */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-lg dark:bg-slate-900/95"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16 md:h-20">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 cursor-pointer"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 bg-linear-to-br from-blue-600 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg md:text-xl">
                  💊
                </span>
              </div>
              <div className="hidden sm:block">
                <p className="font-bold text-slate-900 dark:text-white text-sm md:text-base">
                  دلتا
                </p>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">
                  صيدليات
                </p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(link.href)}
                  className="relative px-4 py-2 text-slate-700 dark:text-slate-300 font-medium text-sm transition-colors hover:text-blue-600 dark:hover:text-blue-400 group"
                >
                  {link.label}
                  <span className="absolute bottom-0 right-0 w-0 h-0.5 bg-linear-to-r from-blue-600 to-green-600 group-hover:w-full transition-all duration-300"></span>
                </motion.button>
              ))}
            </div>

            {/* CTA Button and Mobile Menu */}
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("#contact")}
                className="hidden sm:block px-6 py-2 bg-linear-to-r from-blue-600 to-green-600 text-white rounded-lg font-medium text-sm hover:shadow-lg transition-all"
              >
                اتصل بنا
              </motion.button>

              {/* Mobile Menu Button */}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <svg
                  className="w-6 h-6 text-slate-700 dark:text-slate-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={
                      isMobileMenuOpen
                        ? "M6 18L18 6M6 6l12 12"
                        : "M4 6h16M4 12h16M4 18h16"
                    }
                  />
                </svg>
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{
              opacity: isMobileMenuOpen ? 1 : 0,
              height: isMobileMenuOpen ? "auto" : 0,
            }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden border-t border-slate-200 dark:border-slate-800"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link, index) => (
                <motion.button
                  key={index}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection(link.href)}
                  className="block w-full text-right px-4 py-3 text-slate-700 dark:text-slate-300 font-medium hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection("#contact")}
                className="w-full px-4 py-3 bg-linear-to-r from-blue-600 to-green-600 text-white rounded-lg font-medium hover:shadow-lg transition-all"
              >
                اتصل بنا
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* ============ HERO SECTION ============ */}
      <section
        id="hero"
        className="relative w-full min-h-screen flex items-center justify-center overflow-hidden pt-20"
      >
        {/* Animated Background Gradients */}
        <div className="absolute inset-0 bg-linear-to-br from-blue-50/50 via-white to-green-50/50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 z-0"></div>

        {/* Animated blurred shapes */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 right-10 w-96 h-96 bg-blue-300/30 rounded-full mix-blend-multiply filter blur-[100px]"
        />
        <motion.div
          animate={{ scale: [1, 1.5, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 left-10 w-120 h-120 bg-green-300/20 rounded-full mix-blend-multiply filter blur-[100px]"
        />

        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-[0.03] z-0"
          style={{
            backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
            backgroundSize: "32px 32px",
          }}
        ></div>

        {/* Main Content Container - Centered */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
          {/* Top Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 px-4 py-2 bg-white/60 dark:bg-slate-800/60 backdrop-blur-md rounded-full border border-slate-200 dark:border-slate-700 shadow-sm mb-8"
          >
            <span className="text-xl pl-2">🚀</span>
            <span className="text-sm font-bold bg-linear-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              قريبًا في صعيد مصر
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl font-black text-slate-900 dark:text-white leading-tight mb-6"
          >
            صيدليات دلتا مصر
            <br />
            <span className="bg-linear-to-r from-blue-600 via-teal-500 to-green-600 bg-clip-text text-transparent text-3xl sm:text-5xl md:text-6xl mt-4 inline-block p-2">
              رعاية صحية أقرب لك… وثقة من أول يوم
            </span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-slate-600 dark:text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            نستعد لإطلاق مجموعة صيدليات دلتا مصر في صعيد مصر، لنقدم لك تجربة
            صيدلانية مختلفة تجمع بين السرعة والثقة وخدمة تهتم بتفاصيلك اليومية.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("#contact")}
              className="relative overflow-hidden group px-8 py-4 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl font-bold text-lg shadow-[0_0_40px_-10px_rgba(0,0,0,0.3)] hover:shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)] transition-all duration-300"
            >
              <span className="relative z-10 text-white dark:text-slate-900 transition-colors group-hover:text-white">
                تواصل معنا
              </span>
              <div className="absolute inset-0 bg-linear-to-r from-blue-600 to-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => scrollToSection("#about")}
              className="px-8 py-4 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 rounded-2xl font-bold text-lg hover:bg-white dark:hover:bg-slate-800 transition-all duration-300"
            >
              تابعنا
            </motion.button>
          </motion.div>
        </div>

        {/* Floating Cards (Background/Foreground Elements) */}

        {/* Card 1 - Top Left */}
        <motion.div
          initial={{ opacity: 0, x: -50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: [0, -15, 0] }}
          transition={{
            opacity: { duration: 1, delay: 0.8 },
            x: { duration: 1, delay: 0.8 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 },
          }}
          className="absolute hidden lg:flex top-32 left-10 xl:left-32 w-48 h-auto flex-col items-center p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 shadow-2xl z-10"
        >
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center mb-3">
            <span className="text-2xl">💊</span>
          </div>
          <h3 className="font-bold text-slate-800 dark:text-white text-sm">
            أدوية أصلية
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            100% مضمونة
          </p>
        </motion.div>

        {/* Card 2 - Top Right */}
        <motion.div
          initial={{ opacity: 0, x: 50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: [0, 20, 0] }}
          transition={{
            opacity: { duration: 1, delay: 1 },
            x: { duration: 1, delay: 1 },
            y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
          }}
          className="absolute hidden lg:flex top-40 right-10 xl:right-32 w-48 h-auto flex-col items-center p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 shadow-2xl z-10"
        >
          <div className="w-12 h-12 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mb-3">
            <span className="text-2xl">🚚</span>
          </div>
          <h3 className="font-bold text-slate-800 dark:text-white text-sm">
            توصيل سريع
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            لحد باب البيت
          </p>
        </motion.div>

        {/* Card 3 - Bottom Left */}
        <motion.div
          initial={{ opacity: 0, x: -30, y: -50 }}
          animate={{ opacity: 1, x: 0, y: [0, 15, 0] }}
          transition={{
            opacity: { duration: 1, delay: 1.2 },
            x: { duration: 1, delay: 1.2 },
            y: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 },
          }}
          className="absolute hidden md:flex bottom-32 left-8 xl:left-24 w-52 h-auto flex-col items-center p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 shadow-2xl z-10"
        >
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mb-3">
            <span className="text-2xl">👨‍⚕️</span>
          </div>
          <h3 className="font-bold text-slate-800 dark:text-white text-sm">
            استشارة صيدلانية
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            فريق متخصص
          </p>
        </motion.div>

        {/* Card 4 - Bottom Right */}
        <motion.div
          initial={{ opacity: 0, x: 30, y: -50 }}
          animate={{ opacity: 1, x: 0, y: [0, -20, 0] }}
          transition={{
            opacity: { duration: 1, delay: 1.4 },
            x: { duration: 1, delay: 1.4 },
            y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 },
          }}
          className="absolute hidden md:flex bottom-40 right-8 xl:right-24 w-44 h-auto flex-col items-center p-4 bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl rounded-2xl border border-white/20 dark:border-slate-700/50 shadow-2xl z-10"
        >
          <div className="text-3xl mb-2">⭐</div>
          <div className="flex gap-1 mb-1">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-yellow-400"></div>
            ))}
          </div>
          <h3 className="font-bold text-slate-800 dark:text-white text-xs text-center mt-1">
            خدمة تثق فيها
          </h3>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-6 left-1/2 transform -translate-x-1/2 text-center z-10"
        >
          <p className="text-slate-500 dark:text-slate-400 text-xs mb-2">
            اسحب للأسفل
          </p>
          <svg
            className="w-5 h-5 mx-auto text-slate-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </motion.div>
      </section>
    </>
  );
}
