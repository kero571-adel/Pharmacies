"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/components/ui/animations";

export default function Testimonials() {
  const testimonials = [
    {
      name: "أحمد محمود",
      role: "مريض كريم",
      image: "👨‍💼",
      rating: 5,
      comment:
        "خدمة متميزة وسريعة جداً! الصيادلة محترفون جداً والتوصيل كان في الموعد المحدد تماماً.",
      city: "أسيوط",
    },
    {
      name: "فاطمة السيد",
      role: "أم عائلة",
      image: "👩‍🦰",
      rating: 5,
      comment:
        "أول مرة أتعامل مع صيدليات دلتا وأنا ممتنة جداً. الأدوية أصلية والأسعار معقولة جداً.",
      city: "سوهاج",
    },
    {
      name: "محمد إبراهيم",
      role: "طبيب",
      image: "👨‍⚕️",
      rating: 5,
      comment:
        "أوصي بشدة بصيدليات دلتا. لديهم معايير جودة عالية جداً وتعامل احترافي مع المرضى.",
      city: "قنا",
    },
    {
      name: "سارة خالد",
      role: "موظفة",
      image: "👩‍💼",
      rating: 5,
      comment:
        "خدمة التوصيل 24/7 رائعة جداً! لا أحتاج للقلق حول الأدوية، دائماً في الموعد.",
      city: "الأقصر",
    },
    {
      name: "علي محسن",
      role: "رب عائلة",
      image: "👨‍🦱",
      rating: 5,
      comment:
        "أفضل صيدلية لمعاملة العملاء. الموظفون لطيفون ومساعدون جداً في كل شيء.",
      city: "الوادي الجديد",
    },
    {
      name: "ليلى أحمد",
      role: "طالبة",
      image: "👩",
      rating: 5,
      comment:
        "سعيدة جداً بالخدمة! التطبيق سهل الاستخدام والدعم الفني متعاون جداً.",
      city: "أسيوط",
    },
  ];

  return (
    <section className="relative w-full py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-x-1/2"></div>
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-yellow-100 rounded-full">
            <span className="text-yellow-700 font-bold text-sm">
              ⭐ تقييمات العملاء
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6 leading-tight">
            آراء عملائنا الكرام
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            يثق بنا آلاف العملاء في صعيد مصر ويتابعون خدماتنا المتميزة يومياً
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div key={index} variants={fadeInUp} className="group">
              <motion.div
                whileHover={{
                  y: -8,
                  boxShadow: "0 20px 40px rgba(59, 130, 246, 0.1)",
                }}
                transition={{ duration: 0.3 }}
                className="relative h-full bg-white rounded-2xl p-8 border border-blue-100 shadow-lg overflow-hidden"
              >
                {/* Decorative background */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-blue-100 to-green-100 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2"></div>

                {/* Stars */}
                <div className="flex justify-end gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-xl">
                      ⭐
                    </span>
                  ))}
                </div>

                {/* Comment */}
                <p className="text-slate-700 text-right mb-6 leading-relaxed text-lg font-light">
                  "{testimonial.comment}"
                </p>

                {/* Divider */}
                <div className="border-t border-slate-100 my-6"></div>

                {/* Author Info */}
                <div className="flex items-center justify-end gap-3">
                  <div className="text-right">
                    <h4 className="font-bold text-slate-900">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-slate-600">
                      {testimonial.role} • {testimonial.city}
                    </p>
                  </div>
                  <div className="text-4xl flex-shrink-0">
                    {testimonial.image}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { icon: "👥", number: "5,000+", label: "عميل سعيد" },
            { icon: "⭐", number: "4.9/5", label: "متوسط التقييم" },
            { icon: "📦", number: "10,000+", label: "طلب تم إنجازه" },
            { icon: "🚀", number: "24/7", label: "خدمة مستمرة" },
          ].map((stat, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 text-center border border-blue-100 hover:border-blue-300 transition-all"
            >
              <div className="text-5xl mb-3">{stat.icon}</div>
              <h3 className="text-3xl font-black text-slate-900 mb-2">
                {stat.number}
              </h3>
              <p className="text-slate-600 font-semibold">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
