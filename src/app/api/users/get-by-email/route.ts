import { NextResponse, NextRequest } from "next/server";
import dbConnect from "@/service/dbconnection";
import UserModel from "@/service/models/user.model";


export async function GET(req: NextRequest) {
    try {
        await dbConnect();



        const email = req.nextUrl.searchParams.get("email");

        if (!email || typeof email !== "string") {
            return NextResponse.json({ message: "Email requis" }, { status: 400 });
        }

        const user = await UserModel.findOne(
            { user_email: email, user_deleted: false },
            { user_password: 0 } // exclut le mot de passe
        ).lean();

        if (!user) {
            return NextResponse.json({ message: "Utilisateur non trouvé" }, { status: 404 });
        }

        return NextResponse.json(user, { status: 200 });
    } catch (error) {
        console.error("Erreur lors de la récupération de l'utilisateur:", error);
        return NextResponse.json({ message: "Erreur serveur." }, { status: 500 });
    }
}