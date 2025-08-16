import mongoose, { Schema, Types, Document } from "mongoose";
import { IUser } from "../types/user.type";
import User from "./user.model";
export interface Company extends Document {
    comp_name: string;
    comp_email: string;
    comp_phone?: string;
    comp_address?: string;
    comp_sector: string;
    comp_logo_url?: string;
    comp_type: "startup" | "pme" | "grande_entreprise";
    comp_deleted: boolean;
    create_ui: Types.ObjectId | IUser;
    update_ui: Types.ObjectId | IUser;
    createdAt: Date;
    updatedAt: Date;
}

const CompanySchema = new Schema<Company>(
    {
        comp_name: { type: String, required: true },
        comp_email: { type: String, required: true, unique: true },
        comp_phone: String,
        comp_address: String,
        comp_sector: { type: String, required: true },
        comp_logo_url: String,
        comp_type: {
            type: String,
            enum: ["startup", "pme", "grande_entreprise"],
            required: true,
        },
        comp_deleted: {
            type: Boolean,
            default: false,
            required: true,
        },
        create_ui: { type: Schema.Types.ObjectId, ref: "Users", required: true },
        update_ui: { type: Schema.Types.ObjectId, ref: "Users", required: true },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

// 🔁 Virtual pour retrouver les stages de cette compagnie
CompanySchema.virtual("comp_internships", {
    ref: "Internships",
    localField: "_id",
    foreignField: "int_company",
});

// ✅ Nom cohérent : Company / companies
export default mongoose.models.Company || mongoose.model<Company>("Company", CompanySchema, "companies");
