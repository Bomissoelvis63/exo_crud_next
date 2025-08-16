import { NextResponse } from "next/server";
import dbConnect from "@/service/dbconnection";
import Pet from "@/service/models/pet.model";

export async function GET(_: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const pet = await Pet.findById(params.id);
        if (!pet) return NextResponse.json({ message: "Introuvable" }, { status: 404 });
        return NextResponse.json(pet);
    } catch (error) {
        return NextResponse.json({ message: "Erreur", error }, { status: 500 });
    }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const data = await req.json();
        const updated = await Pet.findByIdAndUpdate(params.id, data, { new: true });
        return NextResponse.json(updated);
    } catch (error) {
        return NextResponse.json({ message: "Erreur de mise à jour", error }, { status: 400 });
    }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        await Pet.findByIdAndDelete(params.id);
        return NextResponse.json({ message: "Supprimé avec succès" });
    } catch (error) {
        return NextResponse.json({ message: "Erreur de suppression", error }, { status: 500 });
    }
}
