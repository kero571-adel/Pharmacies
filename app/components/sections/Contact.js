"use client";

import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { fadeInUp, staggerContainer } from "@/components/ui/animations";

export default function Contact() {
  const contactMethods = [
    {
      icon: "📞",
      title: "اتصل بنا",
      value: "+20 123 456 7890",
      action: "tel:+201234567890",
      label: "رقم الهاتف",
    },
    {
      icon: "💬",
      title: "واتساب",
      value: "+20 123 456 7890",
      action: "https://wa.me/201234567890?text=مرحباً أود الاستفسار عن خدماتكم",
      label: "راسلنا مباشرة",
    },
    {
      icon: "📧",
      title: "البريد الإلكتروني",
      value: "info@delta-pharmacy.com",
      action: "mailto:info@delta-pharmacy.com",
      label: "أرسل لنا بريد",
    },
    {
      icon: "📍",
      title: "الموقع",
      value: "صعيد مصر - قريباً",
      action: null,
      label: "تابعنا",
    },
  ];

  return (
    <section
      id="contact"
      className="relative w-full py-20 bg-gradient-to-br from-blue-50 to-white"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            تواصل معنا
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            نحن هنا لخدمتك - اختر طريقة التواصل الأنسب لك
          </p>
        </motion.div>

        {/* Contact Methods Grid */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {contactMethods.map((method, index) => (
            <motion.div key={index} variants={fadeInUp}>
              <motion.a
                href={method.action || "#"}
                target={
                  method.action?.startsWith("http") ? "_blank" : undefined
                }
                rel={
                  method.action?.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                whileHover={{ scale: 1.05, y: -8 }}
                transition={{ duration: 0.3 }}
                className={`block p-6 rounded-2xl bg-white border-2 border-transparent hover:border-blue-600 shadow-lg hover:shadow-xl transition-all text-center h-80 flex flex-col justify-center ${
                  !method.action ? "cursor-default" : "cursor-pointer"
                }`}
              >
                <div className="text-5xl mb-3">{method.icon}</div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  {method.title}
                </h3>
                <p className="text-blue-600 font-semibold mb-2 text-lg font-cairo">
                  {method.value}
                </p>
                <p className="text-sm text-slate-500">{method.label}</p>
              </motion.a>
            </motion.div>
          ))}
        </motion.div>

        {/* Call to Action Banner */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl p-8 md:p-12 text-white text-center"
        >
          <h3 className="text-3xl font-bold mb-4">هل لديك استفسار؟</h3>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            فريقنا المتميز جاهز للإجابة على جميع أسئلتك والرد على استفساراتك في
            أسرع وقت
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="white"
              onClick={() => (window.location.href = "tel:+201234567890")}
            >
              اتصل الآن
            </Button>
            <Button
              variant="white"
              onClick={() =>
                (window.location.href =
                  "https://wa.me/201234567890?text=مرحباً")
              }
            >
              راسل على واتساب
            </Button>
          </div>
        </motion.div>

        {/* Trust Message */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="mt-12 p-6 bg-green-50 border border-green-200 rounded-xl text-center"
        >
          <p className="text-green-700 font-semibold text-right">
            🔒 جميع معلوماتك آمنة وسرية - نحن نحترم خصوصيتك ولا نشارك بيانات
            العملاء مع أحد
          </p>
        </motion.div>
      </div>
    </section>
  );
}
