import { NextResponse } from "next/server";
import dbConnect from "@/service/dbconnection";
import Compagnys from "@/service/models/company.model";

export async function GET(_: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const compagnys = await Compagnys.findById(params.id);
        if (!compagnys) return NextResponse.json({ message: "Introuvable" }, { status: 404 });
        return NextResponse.json(compagnys);
    } catch (error) {
        return NextResponse.json({ message: "Erreur", error }, { status: 500 });
    }
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        const data = await req.json();
        const updated = await Compagnys.findByIdAndUpdate(params.id, data, { new: true });
        return NextResponse.json(updated);
    } catch (error) {
        return NextResponse.json({ message: "Erreur de mise à jour", error }, { status: 400 });
    }
}

export async function DELETE(_: Request, { params }: { params: { id: string } }) {
    try {
        await dbConnect();
        await Compagnys.findByIdAndDelete(params.id);
        return NextResponse.json({ message: "Supprimé avec succès" });
    } catch (error) {
        return NextResponse.json({ message: "Erreur de suppression", error }, { status: 500 });
    }
}
