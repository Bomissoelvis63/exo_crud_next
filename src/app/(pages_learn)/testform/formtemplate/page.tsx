'use client';

import { useState } from 'react';
import Input from '@/app/components/form/input/InputField';
import Select from '@/app/components/form/Select';
import Label from '@/app/components/form/Label';
import ComponentCard from '@/app/components/common/ComponentCard';
import { signup } from '../../../../actions/signup-auth/auth';
import { useActionState } from 'react';

type UserFormData = {
    user_firstName: string;
    user_lastName: string;
    user_email: string;
    user_phone: string;
    user_address: string;
    user_password: string;
    user_nature: "student" | "school" | "company" | "";
    user_type: "lambdaUsers" | "adminUsers" | "";
    user_deleted: boolean;
};

type Messages = Partial<Record<keyof UserFormData, string>>;

const natureOptions = [
    { value: "", label: "Sélectionnez la nature" },
    { value: "student", label: "Étudiant" },
    { value: "school", label: "École" },
    { value: "company", label: "Entreprise" },
];

const typeOptions = [
    { value: "", label: "Sélectionnez le type" },
    { value: "lambdaUsers", label: "Utilisateur Lambda" },
    { value: "adminUsers", label: "Administrateur" },
];

const initialFormData: UserFormData = {
    user_firstName: '',
    user_lastName: '',
    user_email: '',
    user_phone: '',
    user_address: '',
    user_password: '',
    user_nature: '',
    user_type: '',
    user_deleted: false,
};

export default function UserForm() {
    const [formData, setFormData] = useState<UserFormData>(initialFormData);
    const [warnings, setWarnings] = useState<Messages>({});
    const [errors, setErrors] = useState<Messages>({});
    const [successMessage, setSuccessMessage] = useState('');
    const [state, action, pending] = useActionState(signup, undefined);

    const validateField = (name: keyof UserFormData, value: any): string | null => {
        switch (name) {
            case 'user_firstName':
            case 'user_lastName':
                if (!value || value.trim() === '') return `Le ${name === 'user_firstName' ? 'prénom' : 'nom'} est requis`;
                if (value.trim().length < 10) return 'Trop court';
                return null;
            case 'user_email':
                if (!value || value.trim() === '') return 'L\'email est requis';
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Email invalide';
                return null;
            case 'user_password':
                if (!value || value.length < 6) return 'Le mot de passe doit contenir au moins 6 caractères';
                if (!/[a-zA-Z]/.test(value)) return 'Le mot de passe doit contenir au moins une lettre';
                if (!/[0-9]/.test(value)) return 'Le mot de passe doit contenir au moins un chiffre';
                if (!/[^a-zA-Z0-9]/.test(value)) return 'Le mot de passe doit contenir au moins un caractère spécial';
                return null;
            case 'user_phone':
                if (value && (value.length < 8 || value.length > 15)) return 'Numéro invalide';
                if (value && !/^\+?[0-9\s-]+$/.test(value)) return 'Numéro invalide';
                return null;
            case 'user_nature':
                if (!value) return 'La nature est requise';
                if (!["student", "school", "company"].includes(value)) return 'Valeur invalide';
                return null;
            case 'user_type':
                if (!value) return 'Le type est requis';
                if (!["lambdaUsers", "adminUsers"].includes(value)) return 'Valeur invalide';
                return null;
            default:
                return null;
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: undefined }));
    };

    const handleSelectChange = (name: keyof UserFormData, value: string) => {
        setFormData(prev => ({ ...prev, [name]: value }));
        setErrors(prev => ({ ...prev, [name]: undefined }));
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const warning = validateField(name as keyof UserFormData, value);
        setWarnings({ [name]: warning || undefined });
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newErrors: Messages = {};
        (Object.keys(formData) as (keyof UserFormData)[]).forEach(field => {
            const error = validateField(field, formData[field]);
            if (error) newErrors[field] = error;
        });

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            setWarnings({});
            setSuccessMessage('');
            return;
        }

        setSuccessMessage('Formulaire soumis avec succès !');
        setErrors({});
        setWarnings({});
        console.log('Données soumises :', formData);
        // reset form data
        setFormData(initialFormData);


    };

    return (
        <ComponentCard title="Formulaire Utilisateur" className="p-6 w-[600px] mx-auto">
            <form onSubmit={handleSubmit} action={action} className="space-y-4">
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
                        hint={errors.user_lastName || warnings.user_lastName}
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
                    <Label htmlFor="user_nature">Nature</Label>
                    <Select
                        name='user_nature'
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
                        name='user_type'                        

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
                    className="btn bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    Envoyer
                </button>

                {successMessage && <p className="text-green-600 text-sm mt-2">{successMessage}</p>}
            </form>
        </ComponentCard>
    );
}
