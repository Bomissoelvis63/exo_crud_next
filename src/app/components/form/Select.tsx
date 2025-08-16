import React, { useState, useEffect } from "react";
import { ChevronDownIcon } from "../../../icons";

interface Option {
  value: string;
  label: string;
}

interface SelectProps {
  name: string;
  options: Option[];
  placeholder?: string;
  onChange: (value: string) => void;
  className?: string;
  defaultValue?: string;
  value?: string; // valeur contrôlée depuis le parent
  success?: boolean;
  error?: boolean;
  alert?: boolean;
  hint?: string;
}

const Select: React.FC<SelectProps> = ({
  name,
  options,
  placeholder = "Select an option",
  onChange,
  className = "",
  defaultValue = "",
  value, // si fourni, le select est contrôlé
  success = false,
  error = false,
  alert = false,
  hint,
}) => {
  const [internalValue, setInternalValue] = useState<string>(defaultValue);

  // Si le parent fournit une valeur contrôlée, on met à jour l'état interne
  useEffect(() => {
    if (value !== undefined) {
      setInternalValue(value);
    }
  }, [value]);

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    if (value === undefined) {
      // mode non contrôlé => on met à jour localement
      setInternalValue(newValue);
    }
    onChange(newValue); // on notifie le parent
  };

  return (
    <div>
      <div className="relative">
        <select
        name={name}
          className={`h-11 w-full appearance-none rounded-lg border border-gray-300 px-4 py-2.5 pr-11 text-sm shadow-theme-xs placeholder:text-gray-400 focus:border-brand-300 focus:outline-hidden focus:ring-3 focus:ring-brand-500/10 dark:border-gray-700 dark:bg-gray-900 dark:text-white/90 dark:placeholder:text-white/30 dark:focus:border-brand-800 
            ${internalValue ? "text-gray-800 dark:text-white/90" : "text-gray-400 dark:text-gray-400"} 
            ${className}`}
          value={internalValue}
          onChange={handleChange}
        >
          <option
            value=""
            disabled
            className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
          >
            {placeholder}
          </option>
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="text-gray-700 dark:bg-gray-900 dark:text-gray-400"
            >
              {option.label}
            </option>
          ))}
        </select>
        <span className="absolute text-gray-500 -translate-y-1/2 pointer-events-none right-3 top-1/2 dark:text-gray-400">
          <ChevronDownIcon />
        </span>
      </div>

      {hint && (
        <p
          className={`mt-1.5 text-xs ${error
              ? "text-error-500"
              : alert
                ? "text-yellow-500"
                : success
                  ? "text-success-500"
                  : "text-gray-500"
            }`}
        >
          {hint}
        </p>
      )}
    </div>
  );
};

export default Select;
