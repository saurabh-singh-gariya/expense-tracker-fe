import React, { useState } from "react";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";

interface InputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label: string | React.ReactNode;
  type?: string;
  placeholder?: string;
}

const Input = ({ value, onChange, label, type = "text", placeholder }: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="">
      <label className="text-[13px] text-slate-800 dark:text-gray-300"> {label} </label>
      <div className="input-box">
        <input
          type={
            type === "password" ? (showPassword ? "text" : "password") : "text"
          }
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-transparent outline-none text-gray-900 dark:text-gray-100 placeholder:text-gray-500 dark:placeholder:text-gray-400"
        />

        {type === "password" && (
          <>
            {showPassword ? (
              <FaRegEye
                size={22}
                className="text-primary cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              />
            ) : (
              <FaRegEyeSlash
                size={22}
                className="text-slate-400 dark:text-gray-500 cursor-pointer"
                onClick={() => setShowPassword(!showPassword)}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Input;
