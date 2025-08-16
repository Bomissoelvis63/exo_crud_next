// app/api/test-db/route.ts
import dbConnect from "@/service/dbconnection";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const db = await dbConnect();
        return NextResponse.json({
            message: "Connexion MongoDB réussie ✅",
            dbName: db.connection.name,
            host: db.connection.host,
        });
    } catch (error) {
        return NextResponse.json(
            {
                message: "Erreur de connexion à MongoDB ❌",
                error: (error as Error).message,
            },
            { status: 500 }
        );
    }
}
