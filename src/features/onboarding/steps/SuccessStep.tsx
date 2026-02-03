"use client";

import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store";
import { resetForm } from "@/store/slices/formSlice";
import Button from "@/lib/ui/Button";
import { useRouter } from "next/navigation";

export default function SuccessStep() {
  const data = useSelector((state: RootState) => (state as RootState).form.data);
  const dispatch = useDispatch();
  const router = useRouter();

  const handleReset = () => {
    dispatch(resetForm());
    router.push("/");
  };

  return (
    <div className="text-center py-10">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 200, damping: 20 }}
        className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-primary/30"
      >
        <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
        </svg>
      </motion.div>

      <h2 className="text-4xl font-bold text-gray-900 mb-4">Analysis Complete!</h2>
      <p className="text-xl text-gray-600 mb-8 max-w-md mx-auto">
        Great job, {data.fullName}! We've analyzed your profile and your personalized HealthifyRx plan is ready.
      </p>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-10 max-w-sm mx-auto text-left">
        <h4 className="font-bold text-gray-900 mb-4 uppercase tracking-wider text-sm">Summary</h4>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-500">Age Range</span>
            <span className="font-bold">{data.age}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Weight</span>
            <span className="font-bold">{data.weight} KG</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Target Result</span>
            <span className="text-primary font-bold">In Progress</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 items-center">
        <Button className="w-full max-w-xs shadow-xl shadow-primary/20">
          Get My Full Report
        </Button>
        <button 
          onClick={handleReset}
          className="text-gray-400 hover:text-primary transition-colors text-sm font-medium"
        >
          Start New Analysis
        </button>
      </div>
    </div>
  );
}
