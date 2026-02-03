"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  selected?: boolean;
}

export default function Card({
  children,
  className = "",
  onClick,
  selected = false,
}: CardProps) {
  return (
    <motion.div
      whileHover={onClick ? { scale: 1.01, translateY: -2 } : {}}
      whileTap={onClick ? { scale: 0.99 } : {}}
      onClick={onClick}
      className={`bg-white rounded-2xl p-6 shadow-sm border-2 transition-colors duration-200 ${
        selected ? "border-primary bg-primary/5" : "border-transparent hover:border-gray-100"
      } ${onClick ? "cursor-pointer" : ""} ${className}`}
    >
      {children}
    </motion.div>
  );
}
