"use client";

import { motion } from "framer-motion";
import Button from "@/lib/ui/Button";
import TestimonialCard from "./TestimonialCard";
import { useRouter } from "next/navigation";

export default function HeroSection() {
  const router = useRouter();

  return (
    <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wide text-primary uppercase bg-primary/10 rounded-full">
          Join 1000+ Success Stories
        </span>
        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
          Transform Your Health <br />
          <span className="text-secondary bg-clip-text text-transparent bg-gradient-to-r from-secondary to-primary bg-300% animate-gradient">with ToneOp</span>
        </h1>
        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          The ultimate program to reverse lifestyle diseases and achieve lasting vitality through clinical nutrition and data-driven insights.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            onClick={() => router.push("/onboarding")}
            className="text-lg px-10 py-4 shadow-lg shadow-primary/20"
          >
            Start Now
          </Button>
          <div className="flex items-center gap-2 text-gray-500 font-medium">
            <span className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-200" />
              ))}
            </span>
            <span className="ml-2 text-sm underline cursor-pointer">View Results</span>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="w-full max-w-4xl mt-12 px-4"
      >
        <TestimonialCard />
      </motion.div>
    </section>
  );
}
