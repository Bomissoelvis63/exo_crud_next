'use client';

import { useState } from 'react';

export type Errors<T> = Partial<Record<keyof T, string>>;
export type Warnings<T> = Partial<Record<keyof T, string>>;

export function useAppForm<T extends Record<string, any>>(initialValues: T, validateField: (field: keyof T, value: any) => string | null) {
    const [formData, setFormData] = useState<T>(initialValues);
    const [errors, setErrors] = useState<Errors<T>>({});
    const [warnings, setWarnings] = useState<Warnings<T>>({});
    const [successMessage, setSuccessMessage] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: undefined }));
        
         
    };

    const handleSelectChange = (name: keyof T, value: any) => {
  const key = String(name);
  setFormData(prev => ({ ...prev, [key]: value }));

   setErrors(prev => ({ ...prev, [name]: undefined }));


  console.log(`Field ${key} changed to: ${value}`);
};


    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        const warning = validateField(name as keyof T, value);
        // Reset all warnings
        setWarnings({});
        setWarnings(prev => ({ ...prev, [name]: warning || undefined }));
        console.log(`Field ${name} blurred with value: ${value}, warning: ${warning}`);
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>, onSubmit: (data: T) => Promise<void> | void) => {
        // e.preventDefault();

        const newErrors: Errors<T> = {};
        (Object.keys(formData) as (keyof T)[]).forEach(field => {
            const error = validateField(field, formData[field]);
            if (error) newErrors[field] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setWarnings({});
            setSuccessMessage('');
            return;
        }

        // Clear errors and warnings
        setErrors({});
        setWarnings({});

        // Call submit callback
        Promise.resolve(onSubmit(formData))
            .then(() => {
                setSuccessMessage('Formulaire soumis avec succès !');
                // Optionnel : reset form
                setFormData(initialValues);
            })
            .catch(() => {
                setSuccessMessage('');
            });
    };

    return {
        formData,
        errors,
        warnings,
        successMessage,
        handleChange,
        handleSelectChange,
        handleBlur,
        handleSubmit,
    };
}
