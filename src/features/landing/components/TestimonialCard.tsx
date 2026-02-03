"use client";

import { motion } from "framer-motion";
import Card from "@/lib/ui/Card";

export default function TestimonialCard() {
  return (
    <Card className="overflow-hidden p-0 bg-white border-gray-100">
      <div className="grid md:grid-cols-2">
        {/* Left Side: Before/After Visuals */}
        <div className="relative h-80 md:h-[450px] bg-gray-50 flex items-center justify-center p-8 gap-4">
          <div className="flex-1 h-full flex flex-col gap-2">
            <div className="flex-1 bg-gray-200 rounded-2xl overflow-hidden relative group">
              <div className="absolute inset-0 bg-black/40 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-white text-xs font-bold uppercase tracking-wider">Before</span>
              </div>
              <div className="absolute top-4 left-4 px-2 py-1 bg-white/90 rounded text-[10px] font-bold uppercase">Then</div>
            </div>
            <p className="text-xs font-medium text-gray-500 text-center">92.4 KG</p>
          </div>
          
          <div className="flex-1 h-full flex flex-col gap-2 -mt-8">
            <div className="flex-1 bg-primary/10 rounded-2xl overflow-hidden relative group border-2 border-primary">
              <div className="absolute inset-0 bg-primary/20 flex items-end p-4">
                <span className="text-primary font-bold uppercase tracking-wider text-xs">Now</span>
              </div>
              <div className="absolute top-4 right-4 px-2 py-1 bg-primary rounded text-[10px] font-bold uppercase text-white shadow-sm">Success</div>
            </div>
            <p className="text-xs font-bold text-primary text-center italic">76.2 KG</p>
          </div>
        </div>

        {/* Right Side: Quote and Details */}
        <div className="p-10 flex flex-col justify-center text-left">
          <div className="flex gap-1 mb-4">
            {[1, 2, 3, 4, 5].map((s) => (
              <svg key={s} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <h3 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
            "I reversed my Type-2 diabetes in just 4 months"
          </h3>
          <p className="text-gray-600 mb-8 italic text-lg leading-relaxed">
            "The personalized meal plans and continuous glucose monitoring changed my life. I have more energy than I did in my 20s."
          </p>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gray-200" />
            <div>
              <p className="font-bold text-gray-900">Akash Kumar</p>
              <p className="text-sm text-gray-500">Member since Oct 2025</p>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
