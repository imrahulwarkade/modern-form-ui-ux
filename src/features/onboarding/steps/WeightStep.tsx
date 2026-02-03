"use client";

import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { updateField, nextStep } from "@/store/slices/formSlice";
import Button from "@/lib/ui/Button";
import Input from "@/lib/ui/Input";

export default function WeightStep() {
  const dispatch = useDispatch();
  const weight = useSelector((state: RootState) => (state as RootState).form.data.weight);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { weight }
  });

  const onSubmit = (formData: any) => {
    dispatch(updateField({ field: "weight", value: formData.weight }));
    dispatch(nextStep());
  };

  return (
    <div className="text-left">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">What is your current weight? *</h2>
      <p className="text-gray-500 mb-10">Enter your weight to help us track your progress.</p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="relative">
          <Input
            placeholder="e.g. 75"
            type="number"
            required
            {...register("weight", { 
              required: "Weight is required",
              min: { value: 30, message: "Minimum weight is 30kg" },
              max: { value: 300, message: "Maximum weight is 300kg" }
            })}
            error={errors.weight?.message as string}
            className="text-2xl h-16"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xl">
            KG
          </span>
        </div>

        <Button type="submit" className="w-full mt-8">
          Continue
        </Button>
      </form>
    </div>
  );
}
