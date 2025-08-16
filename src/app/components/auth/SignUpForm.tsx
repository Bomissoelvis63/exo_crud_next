"use client";
import Input from "@/app/components/form/input/InputField";
import Label from "@/app/components/form/Label";
import Select from '@/app/components/form/Select';
import { useAppForm } from '@/hooks/useAppForm';
import { ChevronLeftIcon, EyeCloseIcon, EyeIcon } from "@/icons";
import Link from "next/link";
import React, { useState } from "react";


import { useActionState } from 'react'
import { signup } from '../../../actions/signup-auth/auth';

type UserFormData = {
  user_firstName: string;
  user_lastName: string;
  user_email: string;
  user_phone: string;
  user_address: string;
  user_password: string;
  user_role: string;
  user_nature: "student" | "school" | "company" | "";
  user_type: "lambdaUsers" | "adminUsers" | "";
  user_deleted: boolean;
};

const initialFormData: UserFormData = {
  user_firstName: '',
  user_lastName: '',
  user_email: '',
  user_phone: '',
  user_address: '',
  user_password: '',
  user_role: '',
  user_nature: 'student',
  user_type: 'lambdaUsers',
  user_deleted: false,
};

const natureOptions = [
  { value: 'student', label: 'Étudiant' },
  { value: 'school', label: 'École' },
  { value: 'company', label: 'Entreprise' },
];

const typeOptions = [
  { value: 'lambdaUsers', label: 'Utilisateur Lambda' },
  { value: 'adminUsers', label: 'Administrateur' },
];

function validateField(name: keyof UserFormData, value: any): string | null {
  switch (name) {
    case 'user_firstName':
    case 'user_lastName':
      if (!value || value.trim() === '') return `Le ${name === 'user_firstName' ? 'prénom' : 'nom'} est requis`;
      if (value.trim().length < 2) return 'Trop court';
      return null;
    case 'user_email':
      if (!value || value.trim() === '') return 'L\'email est requis';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Email invalide';
      return null;
    case 'user_password':
      if (value.trim() === '') return null;
      if (!value || value.length < 6) return 'Le mot de passe doit contenir au moins 6 caractères';
      if (!/[a-zA-Z]/.test(value)) return 'Le mot de passe doit contenir au moins une lettre';
      if (!/[0-9]/.test(value)) return 'Le mot de passe doit contenir au moins un chiffre';
      if (!/[^a-zA-Z0-9]/.test(value)) return 'Le mot de passe doit contenir au moins un caractère spécial';
      return null;
    case 'user_phone':
      if (value && (value.length < 8 || value.length > 15)) return 'Numéro invalide';
      if (value && !/^\+?[0-9\s-]+$/.test(value)) return 'Numéro invalide';
      return null;
    // case 'user_nature':
    //   if (!value) return 'La nature est requise';
    //   if (!["student", "school", "company"].includes(value)) return 'Valeur invalide';
    //   return null;
    // case 'user_type':
    //   if (!value) return 'Le type est requis';
    //   if (!["lambdaUsers", "adminUsers"].includes(value)) return 'Valeur invalide';
    //   return null;
    default:
      return null;
  }
}

export default function SignUpForm() {
  const {
    formData,
    errors,
    warnings,
    successMessage,
    handleChange,
    handleSelectChange,
    handleBlur,
    handleSubmit,
  } = useAppForm<UserFormData>(initialFormData, validateField);
  const [state, action, pending] = useActionState(signup, undefined)

  // Exemple simple de callback submit
  const onSubmit = async (data: UserFormData) => {
    // Appelle ton API ici, par ex:
    console.log('Envoi des données:', data);
    // await apiCall(data);
  };

  const [showPassword, setShowPassword] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  return (
    <div className="flex flex-col flex-1 lg:w-1/2 w-full overflow-y-auto no-scrollbar">

      <div className="w-full max-w-lg sm:pt-10 mx-auto mb-5">
        <Link
          href="/"
          className="inline-flex items-center text-sm text-gray-500 transition-colors hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300"
        >
          <ChevronLeftIcon />
          Page precedente
        </Link>
      </div>

      <div className="flex flex-col justify-center items-center flex-1 w-full max-w-[400px] mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div>
          <div className="mb-5 sm:mb-0">
            <h1 className="mb-2 font-semibold text-gray-800 text-title-sm dark:text-white/90 sm:text-title-md">
              Inscription
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Enter your email and password to sign up!
            </p>
          </div>
          <div>
            <div className="relative py-3 sm:pb-15">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200 dark:border-gray-800"></div>
              </div>
            </div>
            <form action={action} onSubmit={e => handleSubmit(e, onSubmit)} className="space-y-4 w-[400px] ">
              <div>
                <Label htmlFor="user_firstName">Prénom (<span className='text-red-600'>*</span>)</Label>
                <Input
                  id="user_firstName"
                  name="user_firstName"
                  type="text"
                  placeholder="Entrez votre prénom"
                  value={formData.user_firstName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={!!errors.user_firstName}
                  alert={!!warnings.user_firstName}
                  hint={errors.user_firstName || warnings.user_firstName}
                  hintClassName={errors.user_firstName ? 'text-red-600' : 'text-yellow-600'}
                />
              </div>

              <div>
                <Label htmlFor="user_lastName">Nom (<span className='text-red-600'>*</span>)</Label>
                <Input
                  id="user_lastName"
                  name="user_lastName"
                  type="text"
                  placeholder="Entrez votre nom"
                  value={formData.user_lastName}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={!!errors.user_lastName}
                  alert={!!warnings.user_lastName}
                  hint={errors.user_lastName || warnings.user_lastName || state?.errors?.user_lastName}
                  hintClassName={errors.user_lastName ? 'text-red-600' : 'text-yellow-600'}
                />
              </div>


              <div>
                <Label htmlFor="user_email">Email (<span className='text-red-600'>*</span>)</Label>
                <Input
                  id="user_email"
                  name="user_email"
                  type="email"
                  placeholder="exemple@domaine.com"
                  value={formData.user_email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={!!errors.user_email}
                  alert={!!warnings.user_email}
                  hint={errors.user_email || warnings.user_email}
                  hintClassName={errors.user_email ? 'text-red-600' : 'text-yellow-600'}
                />
              </div>

              <div>
                <Label htmlFor="user_password">Mot de passe (<span className='text-red-600'>*</span>)</Label>
                <Input
                  id="user_password"
                  name="user_password"
                  type="password"
                  placeholder="Votre mot de passe"
                  value={formData.user_password}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={!!errors.user_password}
                  alert={!!warnings.user_password}
                  hint={errors.user_password || warnings.user_password}
                  hintClassName={errors.user_password ? 'text-red-600' : 'text-yellow-600'}
                />
              </div>


              <div>
                <Label htmlFor="user_address">Adresse</Label>
                <Input
                  id="user_address"
                  name="user_address"
                  type="text"
                  placeholder="Votre adresse"
                  value={formData.user_address}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={!!errors.user_address}
                  alert={!!warnings.user_address}
                  hint={errors.user_address || warnings.user_address}
                  hintClassName={errors.user_address ? 'text-red-600' : 'text-yellow-600'}
                />
              </div>

              <div>
                <Label htmlFor="user_phone">Téléphone</Label>
                <Input
                  id="user_phone"
                  name="user_phone"
                  type="tel"
                  placeholder="+225 0700000000"
                  value={formData.user_phone}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={!!errors.user_phone}
                  alert={!!warnings.user_phone}
                  hint={errors.user_phone || warnings.user_phone}
                  hintClassName={errors.user_phone ? 'text-red-600' : 'text-yellow-600'}
                />
              </div>


              <div>
                <Label htmlFor="user_role">Role</Label>
                <Input
                  id="user_role"
                  name="user_role"
                  type="tel"
                  placeholder="+225 0700000000"
                  value={formData.user_role}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={!!errors.user_role}
                  alert={!!warnings.user_role}
                  hint={errors.user_role || warnings.user_role}
                  hintClassName={errors.user_role ? 'text-red-600' : 'text-yellow-600'}
                />
              </div>


              <div>
                <Label htmlFor="user_nature">Nature</Label>
                <Select
                  name="user_nature"
                  placeholder="Sélectionnez la nature"
                  options={natureOptions}
                  value={formData.user_nature}
                  onChange={value => handleSelectChange('user_nature', value)}

                  className={`dark:bg-dark-900 ${errors.user_nature ? 'border-red-600' : warnings.user_nature ? 'border-yellow-600' : ''
                    }`}
                  error={!!errors.user_nature}
                  alert={!!warnings.user_nature}
                  hint={errors.user_nature || warnings.user_nature}
                />
              </div>

              <div>
                <Label htmlFor="user_type">Type d'utilisateur</Label>
                <Select
                  name="user_type"
                  options={typeOptions}
                  value={formData.user_type}
                  onChange={value => handleSelectChange('user_type', value)}

                  className={`dark:bg-dark-900 ${errors.user_type ? 'border-red-600' : warnings.user_type ? 'border-yellow-600' : ''
                    }`}
                  error={!!errors.user_type}
                  alert={!!warnings.user_type}
                  hint={errors.user_type || warnings.user_type}
                />
              </div>

              <button
                type="submit"
                className="btn bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full py-2.5 mt-10"
                disabled={pending}
              // onSubmit={e => handleSubmit(e, onSubmit)}
              // onClick={() => console.log('Form submitted')}
              >
                Sign up
              </button>

              {successMessage && <p className="text-green-600 text-sm mt-2">{successMessage}</p>}
            </form>

            <div className="mt-5">
              <p className="text-sm font-normal text-center text-gray-700 dark:text-gray-400 sm:text-start">
                Already have an account?
                <Link
                  href="/auth/signin"
                  className="text-brand-500 hover:text-brand-600 dark:text-brand-400"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
