"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { RootState } from "@/store";
import ContactStep from "../steps/ContactStep";
import AgeStep from "../steps/AgeStep";
import SexStep from "../steps/SexStep";
import WeightStep from "../steps/WeightStep";
import HeightStep from "../steps/HeightStep";
import SuccessStep from "../steps/SuccessStep";

const steps = [
  ContactStep,
  AgeStep,
  SexStep,
  WeightStep,
  HeightStep,
  SuccessStep,
];

export default function StepRenderer() {
  const currentStep = useSelector((state: RootState) => (state as RootState).form.currentStep);
  const CurrentStepComponent = steps[currentStep] || ContactStep;

  return (
    <div className="relative w-full overflow-hidden min-h-[400px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          // Mocking the requested full-page transition style
          initial={{ opacity: 0, y: "100vh" }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: "-100vh" }}
          transition={{ 
            duration: 0.8, 
            ease: [0.32, 0.72, 0, 1], // Custom bezier for premium feel
            opacity: { duration: 0.4 } 
          }}
          className="w-full py-8"
        >
          <CurrentStepComponent />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
