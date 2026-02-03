"use client";

import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { nextStep, prevStep } from "@/store/slices/formSlice";

export default function NavigationArrows() {
  const dispatch = useDispatch();
  const currentStep = useSelector((state: RootState) => state.form.currentStep);
  const totalSteps = 6; // Success step included

  return (
    <div className="fixed bottom-10 right-10 flex flex-col gap-2 z-50">
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => dispatch(prevStep())}
        disabled={currentStep === 0}
        className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center border border-gray-100 disabled:opacity-30 disabled:cursor-not-allowed group"
      >
        <svg className="w-6 h-6 text-gray-400 group-hover:text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
        </svg>
      </motion.button>
      
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => dispatch(nextStep())}
        disabled={currentStep === totalSteps - 1}
        className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center border border-gray-100 disabled:opacity-30 disabled:cursor-not-allowed group"
      >
        <svg className="w-6 h-6 text-gray-400 group-hover:text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </motion.button>
    </div>
  );
}
