"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/components/ui/animations";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    {
      icon: "📘",
      name: "Facebook",
      url: "#",
      gradient: "from-blue-600 to-blue-400",
      hoverColor: "hover:shadow-lg hover:shadow-blue-500/50",
    },
    {
      icon: "📷",
      name: "Instagram",
      url: "#",
      gradient: "from-pink-600 to-purple-600",
      hoverColor: "hover:shadow-lg hover:shadow-pink-500/50",
    },
    {
      icon: "💬",
      name: "WhatsApp",
      url: "#",
      gradient: "from-green-600 to-emerald-600",
      hoverColor: "hover:shadow-lg hover:shadow-green-500/50",
    },
  ];

  const quickLinks = [
    { label: "من نحن", href: "#about" },
    { label: "خدماتنا", href: "#services" },
    { label: "تواصل معنا", href: "#contact" },
    { label: "اقتراحاتك", href: "#feedback" },
  ];

  const contactInfo = [
    { icon: "📞", label: "+20 123 456 7890", type: "phone" },
    { icon: "📧", label: "info@delta-pharmacy.com", type: "email" },
    { icon: "📍", label: "صعيد مصر - قريباً", type: "location" },
  ];

  const servicesLinks = [
    { label: "توصيل سريع 24/7", href: "#services" },
    { label: "استشارات صيدلانية", href: "#services" },
    { label: "أدوية موثوقة", href: "#services" },
    { label: "خدمة عملاء ممتازة", href: "#services" },
  ];

  const containerVariants = {
    initial: { opacity: 0 },
    whileInView: { opacity: 1 },
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    viewport: { once: true, margin: "0px 0px -100px 0px" },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  return (
    <footer className="relative w-full bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white py-20 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 100, 0],
            opacity: [0.03, 0.1, 0.03],
          }}
          transition={{ duration: 20, repeat: Infinity }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-blue-600 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            opacity: [0.03, 0.1, 0.03],
          }}
          transition={{ duration: 25, repeat: Infinity }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-emerald-600 rounded-full blur-3xl"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content - Enhanced Grid */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 mb-12 pb-12 border-b border-slate-700/50"
        >
          {/* Brand Section - Enhanced */}
          <motion.div
            variants={itemVariants}
            className="lg:col-span-1 space-y-6"
          >
            <div>
              <motion.h3
                className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 via-emerald-400 to-blue-400 bg-clip-text text-transparent mb-3"
                whileHover={{ scale: 1.05 }}
              >
                صيدليات دلتا
              </motion.h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                رعاية صحية أقرب لك في صعيد مصر. نقدم أدوية أصلية وخدمات صيدلانية
                متميزة مع التزام كامل بمعايير الجودة والسلامة.
              </p>
            </div>

            {/* Social Links with Enhanced Style */}
            <div className="flex gap-4 pt-2">
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative group`}
                  title={link.name}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-r ${link.gradient} rounded-full blur opacity-0 group-hover:opacity-100 transition duration-300`}
                  />
                  <div
                    className={`relative w-12 h-12 flex items-center justify-center rounded-full bg-slate-800 text-2xl transition-all duration-300 ${link.hoverColor} border border-slate-700 group-hover:border-transparent`}
                  >
                    {link.icon}
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-white relative inline-block">
              روابط سريعة
              <motion.div
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"
                layoutId="underline"
                style={{ width: "100%" }}
              />
            </h4>
            <ul className="space-y-3 pt-2">
              {quickLinks.map((link, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: -6, color: "#ffffff" }}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="text-emerald-400 group-hover:text-white transition-colors">
                      ←
                    </span>
                    <span>{link.label}</span>
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services Links Section - New */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-white relative inline-block">
              خدماتنا
              <motion.div
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"
                layoutId="underline-services"
                style={{ width: "100%" }}
              />
            </h4>
            <ul className="space-y-3 pt-2">
              {servicesLinks.map((link, index) => (
                <motion.li key={index} variants={itemVariants}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: -6, color: "#ffffff" }}
                    className="text-slate-400 hover:text-white transition-colors flex items-center gap-2 group"
                  >
                    <span className="text-emerald-400 group-hover:text-white transition-colors">
                      ✓
                    </span>
                    <span>{link.label}</span>
                  </motion.a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info Section */}
          <motion.div variants={itemVariants} className="space-y-6">
            <h4 className="text-lg font-bold text-white relative inline-block">
              معلومات التواصل
              <motion.div
                className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-500 to-emerald-500 rounded-full"
                layoutId="underline-contact"
                style={{ width: "100%" }}
              />
            </h4>
            <div className="space-y-4 pt-2">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-start gap-3 group cursor-pointer"
                  whileHover={{ x: -4 }}
                >
                  <motion.span
                    className="text-2xl group-hover:scale-110 transition-transform flex-shrink-0"
                    whileHover={{ rotate: 10 }}
                  >
                    {info.icon}
                  </motion.span>
                  <span className="text-slate-400 group-hover:text-white transition-colors text-sm">
                    {info.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Coming Soon Notice - Enhanced */}
        <motion.div
          variants={itemVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          whileHover={{ y: -4 }}
          className="p-6 bg-gradient-to-r from-blue-900/50 via-blue-800/30 to-blue-900/50 rounded-xl text-center backdrop-blur-sm border border-blue-700/30 shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-shadow mb-12"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="inline-block mb-2"
          >
            ⏰
          </motion.div>
          <p className="text-blue-100 text-base font-medium mb-2">
            نتطلع لخدمتكم قريباً - اترقبوا الافتتاح الرسمي
          </p>
          <motion.div
            animate={{ width: ["0%", "100%", "0%"] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="h-1 bg-gradient-to-r from-blue-500 via-emerald-500 to-blue-500 rounded-full"
          />
        </motion.div>

        {/* Bottom Footer - Enhanced */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="flex flex-col md:flex-row justify-between items-center gap-6 pt-8 border-t border-slate-700/50"
        >
          <motion.p
            variants={itemVariants}
            className="text-slate-400 text-xs md:text-sm hover:text-slate-300 transition-colors text-center md:text-left"
          >
            جميع الحقوق محفوظة © {currentYear}{" "}
            <span className="text-transparent bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text font-bold">
              صيدليات دلتا مصر
            </span>
            {" | "}تطويرنا لخدمتك الصحية
          </motion.p>
          <motion.div variants={itemVariants} className="flex gap-8">
            <motion.a
              href="#"
              whileHover={{ y: -2, color: "#60a5fa" }}
              className="text-slate-400 hover:text-blue-400 transition-colors text-xs md:text-sm"
            >
              سياسة الخصوصية
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ y: -2, color: "#60a5fa" }}
              className="text-slate-400 hover:text-blue-400 transition-colors text-xs md:text-sm"
            >
              شروط الاستخدام
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ y: -2, color: "#60a5fa" }}
              className="text-slate-400 hover:text-blue-400 transition-colors text-xs md:text-sm"
            >
              الشروط الطبية
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  );
}
