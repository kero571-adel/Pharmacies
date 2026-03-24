"use client";

import { motion } from "framer-motion";

export default function Card({
  children,
  className = "",
  hover = true,
  ...props
}) {
  return (
    <motion.div
      whileHover={
        hover ? { y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" } : {}
      }
      transition={{ duration: 0.3 }}
      className={`bg-white rounded-2xl p-6 shadow-lg transition-all duration-300 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
