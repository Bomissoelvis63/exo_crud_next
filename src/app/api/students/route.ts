import { NextResponse } from "next/server";
import dbConnect from "@/service/dbconnection";
import Students from "@/service/models/student.model";

export async function GET() {
    try {
        await dbConnect();
        const students = await Students.find();
        return NextResponse.json(students);
    } catch (error) {
        return NextResponse.json({ message: "Erreur lors de la récupération", error }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        await dbConnect();
        const body = await req.json();
        const newStudents = await Students.create(body);
        return NextResponse.json(newStudents, { status: 201 });
    } catch (error) {
        return NextResponse.json({ message: "Erreur de création", error }, { status: 400 });
    }
}
