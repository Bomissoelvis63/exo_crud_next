// /pages/api/auth/[...nextauth].ts
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import bcrypt from "bcrypt";
import dbConnect from "@/service/dbconnection";
import Users from "@/service/models/user.model";
import { MongoDBAdapter } from "@auth/mongodb-adapter";
import client from "../../lib/db";
import { z } from "zod";

// =====================
// Validation Zod
// =====================
const signInSchema = z.object({
    user_email: z
        .string()
        .email("Email invalide")
        .min(5, "L'user_email est requis"),
    user_password: z
        .string()
        .min(8, { message: "Le mot de passe doit contenir au moins 8 caractères" })
        .trim(),
});

// =====================
// Providers
// =====================
const providers = [
    // github(),
    // google(),
    // facebook(),
    // twitter(),
    // etc.
    // Authentification par identifiants
    Credentials({
        name: "Identifiants",
        credentials: {
            user_email: {
                label: "Email",
                type: "email",
                placeholder: "johndoe@gmail.com",
            },
            user_password: {
                label: "Mot de passe",
                type: "password",
                placeholder: "Votre mot de passe",
            },
        },
        async authorize(credentials) {
            try {
                if (!credentials?.user_email || !credentials?.user_password) {
                    throw new Error("Email et mot de passe requis");
                }

                // ✅ Validation Zod
                const { user_email, user_password } =
                    await signInSchema.parseAsync(credentials);

                // ✅ Connexion MongoDB
                await dbConnect();

                // ✅ Recherche utilisateur
                const user = await Users.findOne({ user_email });
                if (!user?.user_password) throw new Error("Utilisateur introuvable");

                // ✅ Vérification mot de passe
                const isValidPassword = await bcrypt.compare(
                    user_password,
                    user.user_password
                );

                if (!isValidPassword) throw new Error("Mot de passe invalide");
                if (user.user_deleted) throw new Error("Compte supprimé");

                console.log("✅ Authentification réussie :", user.user_email);
                // update user
            
                return {
                    id: user.id.toString(),       // ou user.user_id si tu l’as
                    name: user.user_firstName ,// fallback si pas de nom
                    email: user.user_email,
                    role: user.user_role,          // si tu veux passer d'autres infos
                };
            } catch (error) {
                console.error("Erreur lors de l'authentification :", error);
                return null;
            }
        },
    }),
];

// =====================
// NextAuth Config
// =====================
 export const { handlers, auth, signIn, signOut } = NextAuth({
    providers,
    pages: {
        signIn: "/auth/signin",
        error: "/auth/error",
    },
    adapter: MongoDBAdapter(client),
    session: {
        strategy: "jwt", // <-- Session stockée en DB
        maxAge: 30 * 60 * 60 * 24,
        updateAge: 10 * 60 * 60 * 24,
    },
    callbacks: {
        async session({ session, token }) {
            if (session.user) {
                session.user.id = token.sub!;
                session.user.name = token.name || token.email!;
                session.user.email = token.email!; 
            }
            return session;
        },
    },
});
 
