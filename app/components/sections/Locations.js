"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/components/ui/animations";

export default function Locations() {
  const locations = [
    {
      icon: "🏥",
      city: "أسيوط",
      status: "قريباً جداً",
      description: "فرع رئيسي متكامل مع خدمات شاملة",
      features: ["استشارات فارمسيوتية", "توصيل 24/7", "ضمان جودة عالي"],
    },
    {
      icon: "🏪",
      city: "سوهاج",
      status: "قريباً",
      description: "فرع حديث بتجهيزات عصرية",
      features: ["صيادلة متخصصون", "مكملات غذائية", "أدوات طبية"],
    },
    {
      icon: "🏢",
      city: "قنا",
      status: "قريباً",
      description: "مركز خدمات صحية متقدم",
      features: ["استشارات مجانية", "توصيل سريع", "أسعار تنافسية"],
    },
    {
      icon: "🏬",
      city: "الأقصر",
      status: "قريباً",
      description: "فرع متخصص في الرعاية الصحية",
      features: ["خدمة 24/7", "فريق محترف", "أدوية أصلية"],
    },
  ];

  const upcomingServices = [
    {
      icon: "📱",
      title: "تطبيق موبايل",
      description: "طلب الأدوية بضغطة زر واحدة",
    },
    {
      icon: "💻",
      title: "موقع إلكتروني",
      description: "متجر إلكتروني آمن وسهل الاستخدام",
    },
    {
      icon: "🤖",
      title: "استشارات ذكية",
      description: "نظام AI للاستجابة السريعة",
    },
    {
      icon: "🌐",
      title: "توسع جغرافي",
      description: "توصيل لجميع محافظات صعيد مصر",
    },
  ];

  return (
    <section className="relative w-full py-24 bg-gradient-to-br from-slate-50 to-white overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-purple-100 rounded-full">
            <span className="text-purple-700 font-bold text-sm">🚀 قريباً</span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6 leading-tight">
            فروعنا الجديدة في صعيد مصر
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            نتطلع لخدمتكم في عدة محافظات بأحدث معايير الجودة والاحترافية
          </p>
        </motion.div>

        {/* Locations Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {locations.map((location, index) => (
            <motion.div key={index} variants={fadeInUp} className="group">
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="relative h-full bg-white rounded-2xl p-8 border-2 border-blue-100 shadow-lg hover:shadow-2xl hover:border-blue-300 transition-all overflow-hidden"
              >
                {/* Coming Soon Badge */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-purple-100 rounded-full text-xs font-bold text-purple-700">
                  {location.status}
                </div>

                {/* Icon */}
                <div className="text-6xl mb-4">{location.icon}</div>

                {/* Content */}
                <h3 className="text-2xl font-black text-slate-900 mb-2">
                  {location.city}
                </h3>
                <p className="text-slate-600 mb-6 leading-relaxed text-right">
                  {location.description}
                </p>

                {/* Features */}
                <div className="space-y-2 pt-4 border-t border-slate-100">
                  {location.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-end gap-2"
                    >
                      <span className="text-sm text-slate-600">{feature}</span>
                      <span className="text-green-600">✓</span>
                    </div>
                  ))}
                </div>

                {/* Notify Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-6 py-2 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-lg font-bold hover:shadow-lg transition-all text-sm"
                >
                  أخبرني عند الافتتاح
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Upcoming Services Section */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h3 className="text-4xl font-black text-slate-900 mb-4">
              خدمات جديدة قريباً
            </h3>
            <p className="text-lg text-slate-600">
              نعمل على تطوير خدمات مبتكرة لتحسين تجربتك معنا
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="whileInView"
            viewport={{ once: true, margin: "0px 0px -100px 0px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {upcomingServices.map((service, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 border-2 border-blue-100 text-center hover:border-blue-300 transition-all"
              >
                <div className="text-6xl mb-4">{service.icon}</div>
                <h4 className="text-xl font-bold text-slate-900 mb-2">
                  {service.title}
                </h4>
                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Newsletter Signup */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-8 md:p-12 text-white text-center shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-4">
            تابع أخبار الافتتاحات الجديدة
          </h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            اشترك في قائمتنا البريدية واحصل على أخبار الفروع الجديدة والعروض
            الخاصة أولاً
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <input
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              className="px-6 py-3 rounded-lg bg-white/20 text-white placeholder-white/70 border border-white/30 focus:border-white outline-none transition backdrop-blur-sm text-right"
              dir="rtl"
            />
            <button className="px-8 py-3 bg-white text-blue-600 font-bold rounded-lg hover:bg-blue-50 transition-all transform hover:scale-105 whitespace-nowrap">
              اشترك الآن
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
