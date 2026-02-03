"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { updateField, nextStep } from "@/store/slices/formSlice";
import Card from "@/lib/ui/Card";

const ageRanges = [
  "Below 25 years",
  "25 - 35 years",
  "36 - 45 years",
  "46 - 55 years",
  "Above 55 years",
];

export default function AgeStep() {
  const dispatch = useDispatch();
  const selectedAge = useSelector((state: RootState) => (state as RootState).form.data.age);

  const handleSelect = (age: string) => {
    dispatch(updateField({ field: "age", value: age }));
    setTimeout(() => dispatch(nextStep()), 400); // Small delay for visual feedback
  };

  return (
    <div className="text-left">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">How old are you? *</h2>
      <p className="text-gray-500 mb-10">Select your age range to help us personalize your plan.</p>
      
      <div className="grid gap-4">
        {ageRanges.map((range) => (
          <Card
            key={range}
            selected={selectedAge === range}
            onClick={() => handleSelect(range)}
            className="flex items-center justify-between py-4"
          >
            <span className="font-semibold text-gray-700">{range}</span>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
              selectedAge === range ? "border-primary bg-primary" : "border-gray-200"
            }`}>
              {selectedAge === range && (
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" />
                </svg>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
