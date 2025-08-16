'use server'

import { usersSignupZodSchema, FormState } from '@/service/validation/users.zodschema'

export async function signup(state: FormState, formData: FormData) {
    try {
        // 1. Validation Zod



        const validatedFields = usersSignupZodSchema.safeParse({
            user_firstName: formData.get('user_firstName')?.toString(),
            user_lastName: formData.get('user_lastName')?.toString(),
            user_email: formData.get('user_email')?.toString(),
            user_password: formData.get('user_password')?.toString(),
            user_phone: formData.get('user_phone')?.toString(),
            user_address: formData.get('user_address')?.toString(),
            user_avatar_url: formData.get('user_avatar_url')?.toString(),
            user_role: formData.get('user_role')?.toString(),
            user_nature: formData.get('user_nature'),
            user_type: formData.get('user_type'),
        });

        // return null if user_nature or user_type is not provided
        if (formData.get('user_nature') === '' || formData.get('user_type') === '') {
            console.error("❌ user_nature or user_type is missing");
            return {
                success: false,
                errors: {
                    user_nature: ["La nature est requise."],
                    user_type: ["Le type est requis."],
                },
                message: "Veuillez fournir la nature et le type d'utilisateur.",
            };
        }

        console.log('✅ user_nature', formData.get('user_nature'));
        console.log('✅ user_type', formData.get('user_type'));
        console.log('✅ user_phone', formData.get('user_phone'));


        if (!validatedFields.success) {
            console.error("❌ Erreurs de validation :", validatedFields.error.flatten().fieldErrors);
            // Retourner les erreurs de validation
            console.error("Champs invalides :", validatedFields.error.flatten().fieldErrors);
            // On retourne un objet avec les erreurs pour l'affichage dans le formulaire
            // données reçues 
            // données reçues
            console.error("Données reçues :", Object.fromEntries(formData.entries()));
            return {
                success: false,
                errors: validatedFields.error.flatten().fieldErrors,
                message: "Certains champs sont invalides."
            };
        }

        const {
            user_firstName,
            user_lastName,
            user_email,
            user_password,
            user_phone,
            user_address,
            user_avatar_url,
            user_role,
            user_nature,
            user_type,
        } = validatedFields.data;

        const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";

        // 2. Envoi vers l'API
        const res = await fetch(`${baseUrl}/api/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                user_firstName,
                user_lastName,
                user_email,
                user_password,
                user_phone,
                user_address,
                user_avatar_url,
                user_role,
                user_nature,
                user_type,
                user_deleted: false,
            }),
        });

        console.log('🔄 Requête envoyée au serveur');

        // 3. Gestion d'erreur HTTP
        if (!res.ok) {
            console.error("❌ Erreur lors de l'inscription :", res.status, res.statusText);
            let errorData: any;
            try {
                errorData = await res.json();
            } catch {
                errorData = { message: "Erreur inconnue côté serveur" };
            }

            return {
                success: false,
                errors: errorData.errors || {},
                message: errorData.message || `Erreur serveur (${res.status})`,
            };
        }

        const user = await res.json();
        console.log('✅ Utilisateur inscrit :', user);

        // 4. Retour succès
        return {
            success: true,
            message: 'Compte créé avec succès !',
            data: user
        };

    } catch (err: any) {
        console.error("❌ Erreur critique signup:", err);
        return {
            success: false,
            message: "Une erreur inattendue est survenue. Veuillez réessayer.",
            errors: {},
        };
    }
}
