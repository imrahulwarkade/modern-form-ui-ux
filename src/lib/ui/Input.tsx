"use client";

interface InputProps {
  label?: string;
  placeholder?: string;
  type?: string;
  error?: string;
  required?: boolean;
  className?: string;
  [key: string]: any;
}

export default function Input({
  label,
  placeholder,
  type = "text",
  error,
  required = false,
  className = "",
  ...props
}: InputProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        className={`px-4 py-3 rounded-xl border transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-primary/20 ${
          error ? "border-red-500" : "border-gray-200 focus:border-primary"
        }`}
        {...props}
      />
      {error && <span className="text-xs text-red-500 mt-1">{error}</span>}
    </div>
  );
}
