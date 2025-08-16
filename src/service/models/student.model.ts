import mongoose, { Schema, Document, Types } from "mongoose";
import { IUser } from "../types/user.type";
import User from "./user.model";

export interface Student extends mongoose.Document {
    stud_first_name: string;
    stud_last_name: string;
    stud_email: string;
    stud_phone?: string;
    stud_birthdate?: Date;
    stud_gender: "homme" | "femme" | "autre";
    stud_level: string;
    stud_school: Types.ObjectId; // Many-to-One with School
    stud_internships: Types.ObjectId[]; // Liste des compagnies de stage
    stud_deleted:boolean;
    create_ui: Types.ObjectId | IUser;
    update_ui: Types.ObjectId | IUser;
    createdAt: Date;
    updatedAt: Date;
}

const StudentSchema = new mongoose.Schema<Student>(
    {
        stud_first_name: { type: String, required: true },
        stud_last_name: { type: String, required: true },
        stud_email: { type: String, required: true, unique: true },
        stud_phone: { type: String },
        stud_birthdate: { type: Date },
        stud_gender: {
            type: String,
            enum: ["homme", "femme", "autre"],
            required: true,
        },
        stud_level: { type: String, required: true },
        stud_school: { 
            type: mongoose.Schema.Types.ObjectId,
            ref: "Schools",                  // référence vers School
            required: true, 
        },
        stud_internships: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Compagnys",
            }
        ],
        stud_deleted: {
            type: Boolean,
            default: false,
            required: true,
        },
        create_ui: { type: Schema.Types.ObjectId, ref: "User", required: true },
        update_ui: { type: Schema.Types.ObjectId, ref: "User", required: true },
    },
    { 
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

// 🔁 Tous les stages faits par un étudiant
StudentSchema.virtual("stud_internships", {
    ref: "Internships",
    localField: "_id",
    foreignField: "int_student",
});


export default mongoose.models.Student || mongoose.model<Student>("Student", StudentSchema);
