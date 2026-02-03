"use client";

import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { updateField, nextStep } from "@/store/slices/formSlice";
import Button from "@/lib/ui/Button";
import Input from "@/lib/ui/Input";

export default function HeightStep() {
  const dispatch = useDispatch();
  const height = useSelector((state: RootState) => (state as RootState).form.data.height);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { height }
  });

  const onSubmit = (formData: any) => {
    dispatch(updateField({ field: "height", value: formData.height }));
    dispatch(nextStep());
  };

  return (
    <div className="text-left">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">What is your height? *</h2>
      <p className="text-gray-500 mb-10">Your height helps us calculate your BMI and daily caloric needs.</p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="relative">
          <Input
            placeholder="e.g. 175"
            type="number"
            required
            {...register("height", { 
              required: "Height is required",
              min: { value: 100, message: "Minimum height is 100cm" },
              max: { value: 250, message: "Maximum height is 250cm" }
            })}
            error={errors.height?.message as string}
            className="text-2xl h-16"
          />
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 font-bold text-xl">
            CM
          </span>
        </div>

        <Button type="submit" className="w-full mt-8">
          Finish Analysis
        </Button>
      </form>
    </div>
  );
}
