// Fichier : src/app/api/users/route.ts

import { NextResponse, NextRequest } from "next/server";
import dbConnect from "@/service/dbconnection"; // Assurez-vous que le chemin est correct
import bcrypt from "bcrypt";
import UserModel from "@/service/models/user.model"; // 1. Importer le nouveau modèle User

// GET /api/users -> Liste tous les utilisateurs
export async function GET(_: NextRequest) {
    try {
        await dbConnect();

        // 2. Utiliser UserModel pour trouver les utilisateurs
        const users = await UserModel.find({ user_deleted: false }).lean(); // On filtre pour ne pas afficher les "soft-deleted"



        return NextResponse.json(users);
    } catch (error: unknown) {
        console.error("Erreur lors de la récupération des utilisateurs:", error);
        return NextResponse.json({ message: "Erreur serveur." }, { status: 500 });
    }
}



// POST /api/users -> Crée un utilisateur
export async function POST(req: NextRequest) {
    try {
        await dbConnect();

        const data = await req.json();

        // 3. Hasher le champ user_password s'il est fourni
        if (data.user_password) {
            data.user_password = await bcrypt.hash(data.user_password, 10);
        }

        // 4. Créer le document avec UserModel
        const newUser = await UserModel.create(data);

        console.log("Nouvel utilisateur créé:", newUser);
        return NextResponse.json(newUser, { status: 201 });
    } catch (error: unknown) {
        // La gestion d'erreur de validation fonctionnera parfaitement avec les nouvelles règles du schéma
        if (error instanceof Error) {
            if (error.name === "ValidationError") {
                // Crée un objet pour stocker les erreurs de validation spécifiques
                const validationErrors: Record<string, string> = {};
                for (const key in (error as any).errors) {
                    validationErrors[key] = (error as any).errors[key].message;
                }
                return NextResponse.json({ message: "Erreurs de validation", errors: validationErrors }, { status: 400 });
            }
        }
        // Gérer le cas d'email dupliqué (code d'erreur 11000)
        if ((error as any).code === 11000) {
            return NextResponse.json({ message: "Cette adresse email est déjà utilisée." }, { status: 409 }); // 409 Conflict
        }

        console.error("Erreur lors de la création de l'utilisateur:", error);
        return NextResponse.json({ message: "Erreur serveur." }, { status: 500 });
    }
}