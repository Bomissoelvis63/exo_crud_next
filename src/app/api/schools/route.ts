import { NextResponse } from "next/server";
import dbConnect from "@/service/dbconnection";
import Schools from "@/service/models/school.model";

export async function GET() {
    try {
        await dbConnect();
        const schools = await Schools.find();
        return NextResponse.json(schools);
    } catch (error) {
        return NextResponse.json({ message: "Erreur lors de la récupération", error }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const newSchools = await Schools.create(body);
        return NextResponse.json(newSchools, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Erreur de création", error }, { status: 400 });
    }
}
