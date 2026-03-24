"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { fadeInUp, staggerContainer } from "@/components/ui/animations";

export default function FAQ() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqs = [
    {
      icon: "💊",
      question: "ما هي ساعات عمل الصيدليات؟",
      answer:
        "نحن نعمل 24/7 لخدمتك في جميع الأوقات. خدمة التوصيل متاحة أيضاً في جميع ساعات اليوم والليل. فريقنا المتميز جاهز دائماً لمساعدتك وتقديم أفضل خدمة صحية.",
    },
    {
      icon: "🚚",
      question: "هل تتوفر خدمة التوصيل لجميع المناطق؟",
      answer:
        "نعم، خدمة التوصيل متاحة لجميع مناطق صعيد مصر. نوفر توصيل سريع وآمن مع الالتزام بأعلى معايير الحفاظ على سلامة الأدوية والمنتجات الصيدلانية.",
    },
    {
      icon: "👨‍⚕️",
      question: "هل يمكنني الحصول على استشارة صيدلية؟",
      answer:
        "بالتأكيد! فريقنا من الصيادلة المؤهلين جاهز لتقديم استشارات متخصصة حول الأدوية والعلاجات. يمكنك التواصل معنا عبر الهاتف أو واتساب في أي وقت.",
    },
    {
      icon: "💳",
      question: "ما طرق الدفع المتاحة؟",
      answer:
        "نقبل جميع طرق الدفع الآمنة: الدفع عند الاستلام، التحويل البنكي، والدفع إلكترونياً. جميع معاملاتك محمية وآمنة بنسبة 100% مع أفضل أنظمة التشفير.",
    },
    {
      icon: "🔒",
      question: "هل بيانات العملاء آمنة؟",
      answer:
        "نعم، نحافظ على سرية وأمان جميع بيانات عملائنا بأعلى معايير الأمان والخصوصية. لا نشارك بيانات أحد مع أطراف أخرى تحت أي ظرف من الظروف.",
    },
    {
      icon: "🌟",
      question: "هل الأدوية أصلية مضمونة؟",
      answer:
        "بكل تأكيد! جميع أدويتنا ومنتجاتنا أصلية بنسبة 100% من موردين معتمدين وموثوقين. نقدم شهادات الأصالة لجميع المنتجات.",
    },
  ];

  return (
    <section className="relative w-full py-24 bg-gradient-to-br from-white via-blue-50 to-white overflow-hidden">
      {/* Decorative background */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-100 rounded-full mix-blend-multiply filter blur-3xl opacity-10 translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
              الأسئلة الشائعة
            </span>
          </div>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6 leading-tight">
            الأسئلة التي قد تطرحها
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            نجيب على الأسئلة الأكثر شيوعاً حول خدماتنا الصيدلية المتميزة
          </p>
        </motion.div>

        {/* FAQ Items */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="space-y-4"
        >
          {faqs.map((faq, index) => (
            <motion.div key={index} variants={fadeInUp} className="group">
              <motion.button
                onClick={() =>
                  setExpandedIndex(expandedIndex === index ? null : index)
                }
                whileHover={{ x: 4 }}
                className="w-full text-right p-6 rounded-2xl bg-white border-2 border-transparent hover:border-blue-200 shadow-md hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex-1 text-right">
                    <h3 className="text-xl font-bold text-slate-900 mb-1">
                      {faq.question}
                    </h3>
                  </div>
                  <div className="text-4xl flex-shrink-0">{faq.icon}</div>
                  <motion.div
                    animate={{ rotate: expandedIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 text-blue-600"
                  >
                    <svg
                      className="w-6 h-6"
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
                </div>
              </motion.button>

              {/* Expanded Answer */}
              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="p-6 bg-gradient-to-r from-blue-50 to-green-50 border-2 border-blue-100 rounded-2xl rounded-t-none">
                      <p className="text-slate-700 text-lg leading-relaxed text-right font-light">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="mt-16 p-8 md:p-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl text-white text-center shadow-2xl"
        >
          <h3 className="text-3xl font-bold mb-4">لم تجد إجابتك؟</h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            فريقنا متاح دائماً للإجابة على جميع استفساراتك والرد على أسئلتك
            بسرعة
          </p>
          <a
            href="https://wa.me/201234567890?text=لدي استفسار"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-bold rounded-xl hover:bg-blue-50 transition-all duration-300 transform hover:scale-105"
          >
            تواصل معنا الآن
          </a>
        </motion.div>
      </div>
    </section>
  );
}
