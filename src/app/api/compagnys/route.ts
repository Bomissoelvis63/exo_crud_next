import { NextResponse } from "next/server";
import dbConnect from "@/service/dbconnection";
import Compagnys from "@/service/models/pet.model";

export async function GET() {
    try {
        await dbConnect();
        const pets = await Compagnys.find();
        return NextResponse.json(pets);
    } catch (error) {
        return NextResponse.json({ message: "Erreur lors de la récupération", error }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const newCompagnys = await Compagnys.create(body);
        return NextResponse.json(newCompagnys, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Erreur de création", error }, { status: 400 });
    }
}
