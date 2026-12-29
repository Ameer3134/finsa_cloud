"use client";

import { useState, type InputHTMLAttributes } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { inputClass } from "@/components/ui/Field";

// A password box with an eye button that shows or hides what was typed.
// Use it exactly like a normal <input>, but leave out type and className.
export default function PasswordInput(props: Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "className">) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        {...props}
        type={visible ? "text" : "password"}
        // pr-11 leaves room for the eye. The last part hides Microsoft Edge's own eye so there aren't two.
        className={`${inputClass} pr-11 [&::-ms-reveal]:hidden`}
      />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? "Hide password" : "Show password"}
        aria-pressed={visible}
        className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center rounded-r-lg text-brand-500 hover:text-brand-600"
      >
        {visible ? <FaEyeSlash size={18} aria-hidden="true" /> : <FaEye size={18} aria-hidden="true" />}
      </button>
    </div>
  );
}