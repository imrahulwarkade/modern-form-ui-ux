"use client";

import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { updateField, nextStep } from "@/store/slices/formSlice";
import Button from "@/lib/ui/Button";
import Input from "@/lib/ui/Input";

export default function ContactStep() {
  const dispatch = useDispatch();
  const data = useSelector((state: RootState) => (state as RootState).form.data);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      fullName: data.fullName,
      phoneNumber: data.phoneNumber,
    }
  });

  const onSubmit = (formData: any) => {
    dispatch(updateField({ field: "fullName", value: formData.fullName }));
    dispatch(updateField({ field: "phoneNumber", value: formData.phoneNumber }));
    dispatch(nextStep());
  };

  return (
    <div className="text-left">
      <h2 className="text-3xl font-bold text-gray-900 mb-2">Please fill the following *</h2>
      <p className="text-gray-500 mb-10">Enter your details to avail your free consultation.</p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          label="Full Name"
          placeholder="e.g. Akash Kumar"
          required
          {...register("fullName", { required: "Name is required" })}
          error={errors.fullName?.message as string}
        />
        
        <div className="flex flex-col gap-1">
          <label className="text-sm font-medium text-gray-700">Phone Number <span className="text-red-500">*</span></label>
          <div className="flex gap-2">
            <div className="px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl flex items-center gap-2 text-gray-500">
              <span className="text-lg">🇮🇳</span>
              <span className="font-medium">+91</span>
            </div>
            <Input
              className="flex-1"
              placeholder="99999 99999"
              required
              {...register("phoneNumber", { 
                required: "Phone number is required",
                pattern: { value: /^[0-9]{10}$/, message: "Invalid phone number" }
              })}
              error={errors.phoneNumber?.message as string}
            />
          </div>
        </div>

        <Button type="submit" className="mt-8">
          Next <span className="ml-2 text-xs opacity-60">press Enter ↵</span>
        </Button>
      </form>
    </div>
  );
}
