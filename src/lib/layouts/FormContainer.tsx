"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ReactNode } from "react";

interface FormContainerProps {
  children: ReactNode;
  className?: string;
}

export default function FormContainer({
  children,
  className = "",
}: FormContainerProps) {
  return (
    <main className="min-h-screen pt-32 pb-20 px-6 flex flex-col items-center justify-center bg-background-light">
      <div className={`w-full max-w-2xl mx-auto ${className}`}>
        {children}
      </div>
    </main>
  );
}
