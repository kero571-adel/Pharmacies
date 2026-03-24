"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 overflow-hidden pt-20 pb-20">
      {/* Premium Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
      <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-blob animation-delay-4000"></div>

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left content */}
          <motion.div className="space-y-8" variants={containerVariants}>
            {/* Coming Soon Badge */}
            <motion.div variants={itemVariants} className="inline-block">
              <span className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-blue-100 to-green-100 text-blue-700 text-sm font-bold tracking-wider">
                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3 animate-pulse"></span>
                قريباً - Coming Soon
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl sm:text-6xl lg:text-7xl font-black text-right text-slate-900 leading-tight"
            >
              صيدليات دلتا
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-blue-500 to-green-600 leading-tight">
                مصر
              </span>
            </motion.h1>

            {/* Premium Subheadline */}
            <motion.div variants={itemVariants} className="space-y-3">
              <p className="text-2xl sm:text-3xl font-bold text-slate-700 text-right leading-relaxed">
                رعاية صحية متطورة
              </p>
              <p className="text-lg sm:text-xl text-slate-600 text-right leading-relaxed font-light">
                نحن نقدم خدمات صيدلية متميزة بأعلى معايير الجودة والمصداقية والتميز. كفريق متخصص، نلتزم بتقديم الرعاية الصحية المتكاملة لك ولأسرتك الكريمة.
              </p>
            </motion.div>

            {/* Trust Message - Enhanced */}
            <motion.div
              variants={itemVariants}
              className="bg-gradient-to-r from-green-50 to-emerald-50 border-r-4 border-green-600 p-6 rounded-xl shadow-lg"
            >
              <p className="text-green-700 font-bold text-right text-lg">
                ✓ قريباً نفتتح فروعنا المتعددة في صعيد مصر بأحدث التقنيات والخدمات الصيدلية
              </p>
            </motion.div>

            {/* CTA Buttons - Enhanced */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-start pt-4"
            >
              <Button
                variant="primary"
                className="text-lg py-4"
                onClick={() =>
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                اتصل الآن
              </Button>
              <Button
                variant="outline"
                className="text-lg py-4"
                onClick={() =>
                  document
                    .getElementById("feedback")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                شارك رأيك
              </Button>
            </motion.div>

            {/* Contact Info Preview - Enhanced */}
            <motion.div variants={itemVariants} className="flex gap-8 pt-6">
              <div className="text-right">
                <p className="text-sm text-slate-600 mb-2">📞 اتصل مباشرة</p>
                <p className="text-3xl font-black text-blue-600">
                  +20 123 456 7890
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Right side - Illustration */}
          <motion.div
            variants={itemVariants}
            className="relative h-96 lg:h-full flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="relative w-full h-full"
            >
              {/* Animated background circles */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-200 to-green-200 rounded-3xl opacity-20 animate-pulse"></div>
              <div className="absolute inset-8 bg-gradient-to-br from-blue-100 to-green-100 rounded-3xl opacity-30"></div>

              {/* SVG Medical Icon - Enhanced */}
              <svg
                className="w-full h-full text-blue-600 drop-shadow-lg"
                viewBox="0 0 200 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Pharmacy Cross - Main */}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="currentColor"
                  opacity="0.08"
                />
                <rect
                  x="90"
                  y="40"
                  width="20"
                  height="120"
                  fill="currentColor"
                  opacity="0.9"
                />
                <rect
                  x="40"
                  y="90"
                  width="120"
                  height="20"
                  fill="currentColor"
                  opacity="0.9"
                />

                {/* Pills - Animated appearance */}
                <circle
                  cx="60"
                  cy="140"
                  r="12"
                  fill="currentColor"
                  opacity="0.7"
                />
                <circle
                  cx="140"
                  cy="60"
                  r="12"
                  fill="currentColor"
                  opacity="0.7"
                />
                <circle
                  cx="140"
                  cy="140"
                  r="12"
                  fill="currentColor"
                  opacity="0.7"
                />

                {/* Decorative circles */}
                <circle
                  cx="100"
                  cy="100"
                  r="95"
                  stroke="currentColor"
                  strokeWidth="1"
                  opacity="0.1"
                />
              </svg>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
}
