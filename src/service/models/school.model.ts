import mongoose, { Schema, Document, Types } from "mongoose";

export interface Schools extends mongoose.Document {
    scho_name: string;
    scho_email: string;
    scho_phone?: string;
    scho_address?: string;
    scho_country: string;
    scho_type: "public" | "privé";
    scho_logo_url?: string;
    scho_deleted:"true"|"false";
    create_ui: Types.ObjectId;
    update_ui: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const SchoolsSchema = new mongoose.Schema<Schools>(
    {
        scho_name: { type: String, required: true },
        scho_email: { type: String, required: true, unique: true },
        scho_phone: { type: String },
        scho_address: { type: String },
        scho_country: { type: String, required: true },
        scho_type: {
            type: String,
            enum: ["public", "privé"],
            required: true,
        },
        scho_deleted: {
            type: String,
            enum: ["true", "false"],
            default:"false",
            required: true,
        },
        scho_logo_url: { type: String },
        create_ui: { type: Schema.Types.ObjectId, ref: "Users", required: true },
        update_ui: { type: Schema.Types.ObjectId, ref: "Users", required: true },
    }, {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
    timestamps: true
},
);

// 🧠 Virtual populate : tous les étudiants liés à cette école
SchoolsSchema.virtual("scho_students", {
    ref: "Students",               // nom du modèle lié
    localField: "_id",            // champ local dans School
    foreignField: "stud_school",    // champ dans Student
});

export default mongoose.models.Schools || mongoose.model<Schools>("Schools", SchoolsSchema);
