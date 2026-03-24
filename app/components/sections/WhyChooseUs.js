"use client";

import { motion } from "framer-motion";
import { staggerContainer, fadeInUp } from "@/components/ui/animations";

export default function WhyChooseUs() {
  const trustPoints = [
    {
      icon: "⚡",
      title: "السرعة",
      description: "استجابة سريعة وتوصيل فوري للطلبات في أسرع وقت ممكن",
      color: "from-yellow-500 to-orange-600",
    },
    {
      icon: "✅",
      title: "المصداقية",
      description: "أدوية أصلية مضمونة 100% من الموردين الموثوقين",
      color: "from-green-500 to-emerald-600",
    },
    {
      icon: "⭐",
      title: "الجودة",
      description: "أعلى معايير الجودة والتعقيم والحفظ الدقيق",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: "🕐",
      title: "الخدمة 24/7",
      description: "متاح طوال الوقت وفي جميع الأيام لخدمتك وأسرتك",
      color: "from-blue-500 to-cyan-600",
    },
  ];

  return (
    <section className="relative w-full py-24 bg-gradient-to-br from-white to-blue-50 overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -translate-x-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-x-1/2"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="text-center mb-16"
        >
          <div className="inline-block mb-4 px-4 py-2 bg-blue-100 rounded-full">
            <span className="text-blue-700 font-bold text-sm">
              💎 لماذا نحن
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6 leading-tight">
            لماذا تختار صيدليات دلتا؟
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            نحن نوفر لك كل ما تحتاجه بأعلى مستويات الثقة والجودة والمصداقية
          </p>
        </motion.div>

        {/* Trust Points Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
        >
          {trustPoints.map((point, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="group relative"
            >
              <motion.div
                whileHover={{ scale: 1.08, y: -12 }}
                transition={{ duration: 0.3 }}
                className="relative h-full text-center p-8 rounded-2xl bg-white border-2 border-slate-200 group-hover:border-blue-300 shadow-lg hover:shadow-2xl transition-all overflow-hidden"
              >
                {/* Gradient background accent */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${point.color}`}
                ></div>

                {/* Decorative corner element */}
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br opacity-5 rounded-full -translate-y-1/2 translate-x-1/2"></div>

                {/* Icon Container */}
                <div
                  className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${point.color} text-white shadow-lg mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  <span className="text-4xl">{point.icon}</span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 mb-3">
                  {point.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 text-sm leading-relaxed font-light">
                  {point.description}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Banner */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="relative mb-16 overflow-hidden"
        >
          <div className="bg-gradient-to-r from-blue-600 via-blue-500 to-green-600 rounded-3xl p-8 md:p-16 text-white text-center shadow-2xl relative">
            {/* Animated background elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-screen filter blur-3xl opacity-5 -translate-y-1/2 translate-x-1/2"></div>

            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl md:text-5xl font-black mb-4 relative z-10"
            >
              ثق بنا لسلامتك وسلامة أسرتك
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg md:text-xl max-w-2xl mx-auto text-blue-50 relative z-10 leading-relaxed font-light"
            >
              تعاملك معنا يعني اختيارك للجودة والأمانة والاحترافية. نحن هنا من
              أجلك دائماً، وفي كل خطوة من خطواتك الصحية.
            </motion.p>

            {/* Stats Row */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-10 grid grid-cols-3 gap-6 relative z-10"
            >
              {[
                { icon: "👥", stat: "5,000+", label: "عميل سعيد" },
                { icon: "⭐", stat: "4.9/5", label: "تقييم عملائنا" },
                { icon: "✅", stat: "100%", label: "رضا مضمون" },
              ].map((item, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-3xl mb-2">{item.icon}</div>
                  <p className="text-3xl font-black mb-1">{item.stat}</p>
                  <p className="text-sm text-blue-50">{item.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Additional Benefits */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            {
              icon: "🔒",
              title: "أمان البيانات",
              description: "نحافظ على خصوصيتك بأعلى معايير الأمان والتشفير",
            },
            {
              icon: "💰",
              title: "أسعار عادلة",
              description: "أسعار تنافسية وعادلة دون المساس بالجودة",
            },
            {
              icon: "🌟",
              title: "تجربة ممتازة",
              description: "تجربة عملاء سلسة وممتعة من البداية للنهاية",
            },
          ].map((benefit, idx) => (
            <motion.div
              key={idx}
              variants={fadeInUp}
              className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 text-center border-2 border-blue-100 hover:border-blue-300 transition-all"
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">
                {benefit.title}
              </h4>
              <p className="text-slate-600 leading-relaxed">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
