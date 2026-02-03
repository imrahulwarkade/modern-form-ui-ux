"use client";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { updateField, nextStep } from "@/store/slices/formSlice";
import Card from "@/lib/ui/Card";

const genders = [
  { label: "Female", icon: "👩" },
  { label: "Male", icon: "👨" },
  { label: "Other", icon: "✨" },
];

export default function SexStep() {
  const dispatch = useDispatch();
  const selectedSex = useSelector((state: RootState) => (state as RootState).form.data.sex);

  const handleSelect = (sex: string) => {
    dispatch(updateField({ field: "sex", value: sex }));
    setTimeout(() => dispatch(nextStep()), 400);
  };

  return (
    <div className="text-left">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">What is your sex? *</h2>
      <p className="text-gray-500 mb-10">This helps us calculate your personalized metabolic metrics.</p>
      
      <div className="grid gap-4">
        {genders.map(({ label, icon }) => (
          <Card
            key={label}
            selected={selectedSex === label}
            onClick={() => handleSelect(label)}
            className="flex items-center gap-4 py-5"
          >
            <span className="text-2xl">{icon}</span>
            <span className="font-semibold text-gray-700">{label}</span>
          </Card>
        ))}
      </div>
    </div>
  );
}
