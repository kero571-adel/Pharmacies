"use client";

import { motion } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/components/ui/animations";

export default function About() {
  const features = [
    {
      icon: "🎯",
      title: "رؤيتنا",
      description:
        "أن نكون الخيار الأول الموثوق به للرعاية الصحية في صعيد مصر والمناطق المحيطة",
    },
    {
      icon: "💼",
      title: "رسالتنا",
      description:
        "تقديم خدمات صيدلية عالية الجودة بأسعار معقولة وخدمة عملاء متميزة وموثوقة",
    },
    {
      icon: "⭐",
      title: "قيمنا",
      description:
        "الأمانة والشفافية والاهتمام برفاهية وصحة عملائنا الكرام في كل التعاملات",
    },
  ];

  return (
    <section className="relative w-full py-24 bg-white overflow-hidden" id="about">
      {/* Decorative background */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-x-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -translate-x-1/2"></div>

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
              🏢 معلومات عنا
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6 leading-tight">
            من نحن؟
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            صيدليات دلتا مصر هي مجموعة صيدلية عصرية تهتم بتقديم أفضل الخدمات
            الصحية والصيدلانية
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
              className="relative group"
            >
              <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 text-center border-2 border-blue-100 hover:border-blue-300 shadow-lg hover:shadow-xl transition-all h-full">
                {/* Decorative background */}
                <div className="absolute top-0 right-0 w-12 h-12 bg-gradient-to-br from-blue-200 to-green-200 rounded-full opacity-20 -translate-y-6 translate-x-6 group-hover:scale-150 transition-transform duration-300"></div>

                {/* Icon */}
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-slate-900 mb-4">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-700 leading-relaxed text-lg font-light">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Description Section */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="relative"
        >
          <div className="bg-gradient-to-r from-blue-50 to-green-50 rounded-3xl p-8 md:p-16 border-2 border-blue-100 shadow-xl relative overflow-hidden">
            {/* Decorative accent */}
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-600 to-green-600"></div>

            {/* Content */}
            <div className="space-y-8">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-right text-xl text-slate-800 leading-relaxed font-light"
              >
                نحن فريق متخصص ومكرس من الصيادلة والعاملين في المجال الصحي، نعمل
                بكل جد واجتهاد لتقديم أفضل رعاية صحية لكم ولعائلاتكم الكريمة.
                بخبرة سنوات في المجال، نفهم احتياجاتكم الصحية ونسعى بكل قوة
                لتجاوز توقعاتكم.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-right text-xl text-slate-800 leading-relaxed font-light"
              >
                سيكون لدينا فريق متميز من الصيادلة المؤهلين والموظفين المدربين
                على أعلى مستوى، مجهزين بأحدث التقنيات والمنتجات الصيدلانية،
                وملتزمون بتقديم خدمة متميزة وموثوقة 24/7 لعملائنا الكرام في جميع
                الأوقات.
              </motion.p>
            </div>

            {/* Highlight Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 pt-12 border-t-2 border-blue-200"
            >
              {[
                { label: "سنوات الخبرة", value: "10+" },
                { label: "صيادلة مؤهلون", value: "50+" },
                { label: "عملاء سعداء", value: "5,000+" },
              ].map((stat, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-green-600 mb-2">
                    {stat.value}
                  </div>
                  <p className="text-slate-700 font-semibold">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* Core Values Banner */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="mt-16 p-8 md:p-12 bg-gradient-to-r from-blue-600 via-blue-500 to-green-600 rounded-3xl text-white text-center shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-6">التزامنا تجاهك</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="text-4xl mb-3">🎯</div>
              <p className="font-semibold text-blue-50">
                جودة عالية في كل خدمة
              </p>
            </div>
            <div>
              <div className="text-4xl mb-3">⚡</div>
              <p className="font-semibold text-blue-50">
                سرعة وكفاءة في التنفيذ
              </p>
            </div>
            <div>
              <div className="text-4xl mb-3">💚</div>
              <p className="font-semibold text-blue-50">
                الاهتمام برفاهيتك وصحتك
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
