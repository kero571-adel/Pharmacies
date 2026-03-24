"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import { fadeInUp } from "@/components/ui/animations";

export default function Feedback() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: "", phone: "", message: "" });

      // Reset success message after 5 seconds
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="feedback" className="relative w-full py-20 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            آرائك تهمنا
          </h2>
          <p className="text-lg text-slate-600">
            شارك معنا اقتراحاتك أو تعليقاتك قبل افتتاحنا الرسمي
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          variants={fadeInUp}
          initial="initial"
          whileInView="whileInView"
          viewport={{ once: true, margin: "0px 0px -100px 0px" }}
          className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-8 md:p-12 border border-blue-100"
        >
          {submitted && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 p-4 bg-green-100 border border-green-600 rounded-lg text-green-700 text-center font-semibold"
            >
              ✓ شكراً لك! تم استقبال رسالتك بنجاح
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Field */}
            <motion.div variants={fadeInUp} className="space-y-2">
              <label
                htmlFor="name"
                className="block text-right font-semibold text-slate-900"
              >
                الاسم الكامل
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="أدخل اسمك الكامل"
                required
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition text-right"
              />
            </motion.div>

            {/* Phone Field */}
            <motion.div variants={fadeInUp} className="space-y-2">
              <label
                htmlFor="phone"
                className="block text-right font-semibold text-slate-900"
              >
                رقم الهاتف
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="أدخل رقم الهاتف"
                required
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition text-right"
              />
            </motion.div>

            {/* Message Field */}
            <motion.div variants={fadeInUp} className="space-y-2">
              <label
                htmlFor="message"
                className="block text-right font-semibold text-slate-900"
              >
                رسالتك / اقتراحك
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="شارك معنا ملاحظاتك أو اقتراحاتك..."
                required
                rows="5"
                className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-200 outline-none transition text-right resize-none"
              />
            </motion.div>

            {/* Submit Button */}
            <motion.div
              variants={fadeInUp}
              className="flex justify-center pt-4"
            >
              <Button
                type="submit"
                variant="primary"
                disabled={loading}
                className={loading ? "opacity-70 cursor-not-allowed" : ""}
              >
                {loading ? "جاري الإرسال..." : "إرسال الرسالة"}
              </Button>
            </motion.div>
          </form>

          {/* Trust Message */}
          <motion.div
            variants={fadeInUp}
            className="mt-8 pt-8 border-t border-blue-200 text-center"
          >
            <p className="text-sm text-slate-600">
              🔒 بيانات آمنة: نضمن خصوصية بيانات العملاء الكاملة
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
