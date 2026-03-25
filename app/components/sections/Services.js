"use client";

import { motion } from "framer-motion";
import Card from "@/components/ui/Card";
import { staggerContainer, fadeInUp } from "@/components/ui/animations";

export default function Services() {
  const services = [
    {
      icon: "🚚",
      title: "توصيل الأدوية",
      description: "خدمة توصيل سريعة وآمنة للأدوية مباشرة إلى منزلك 24/7",
      features: ["توصيل في نفس اليوم", "آمن وموثوق", "أسعار عادلة"],
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: "👨‍⚕️",
      title: "استشارات صيدلية",
      description: "استشارات متخصصة من صيادلة مؤهلين وذوي خبرة",
      features: ["نصائح طبية دقيقة", "معلومات الأدوية", "متابعة علاجات"],
      color: "from-green-500 to-green-600",
    },
    {
      icon: "💊",
      title: "توفر المنتجات",
      description: "مجموعة واسعة من الأدوية والمنتجات الصحية الموثوقة",
      features: ["أدوية أصلية", "منتجات عناية", "مكملات غذائية"],
      color: "from-purple-500 to-purple-600",
    },
    {
      icon: "📞",
      title: "خدمة العملاء",
      description: "فريق متميز جاهز لمساعدتك في جميع الأوقات",
      features: ["رد سريع جداً", "حل المشاكل فوراً", "دعم كامل"],
      color: "from-orange-500 to-orange-600",
    },
  ];

  return (
    <section className="relative w-full py-24 bg-gradient-to-br from-slate-50 via-white to-blue-50 overflow-hidden" id="services">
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
              ✨ خدماتنا الأساسية
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6 leading-tight">
            خدمات صيدلية متطورة
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            نقدم لك مجموعة شاملة من الخدمات الصيدلية المتقدمة بأعلى معايير
            الجودة والموثوقية
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {services.map((service, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <motion.div
                whileHover={{
                  y: -12,
                  boxShadow: "0 25px 50px rgba(0,0,0,0.15)",
                }}
                transition={{ duration: 0.3 }}
                className="relative h-full group overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Gradient top accent */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${service.color}`}
                ></div>

                {/* Content */}
                <div className="p-8 flex flex-col h-full">
                  {/* Icon Container */}
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    <span className="text-3xl">{service.icon}</span>
                  </div>

                  {/* Title */}
                  <h3 className="text-2xl font-bold text-slate-900 mb-3 text-right">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-slate-600 mb-6 flex-grow leading-relaxed text-right font-light">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 pt-6 border-t border-slate-100">
                    {service.features.map((feature, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-end gap-3"
                      >
                        <span className="text-sm text-slate-700 font-medium">
                          {feature}
                        </span>
                        <div
                          className={`w-5 h-5 rounded-full bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0`}
                        >
                          <span className="text-white text-xs font-bold">
                            ✓
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full mt-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r ${service.color} hover:shadow-lg transition-all duration-300`}
                  >
                    تعرف أكثر
                  </motion.button>
                </div>

                {/* Hover effect background */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Benefits Section */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="mt-16 p-8 md:p-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl text-white shadow-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-5xl mb-4">🏆</div>
              <h4 className="text-2xl font-bold mb-2">معايير عالمية</h4>
              <p className="text-blue-50 font-light">
                نلتزم بأعلى معايير الجودة الدولية في كل خدمة
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">⚡</div>
              <h4 className="text-2xl font-bold mb-2">سرعة فائقة</h4>
              <p className="text-blue-50 font-light">
                توصيل سريع وفوري في جميع الظروف
              </p>
            </div>
            <div className="text-center">
              <div className="text-5xl mb-4">💯</div>
              <h4 className="text-2xl font-bold mb-2">ضمان كامل</h4>
              <p className="text-blue-50 font-light">
                ضمان رضاك التام على جميع خدماتنا
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
