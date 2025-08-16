import mongoose, { Schema, Document, Types } from "mongoose";

export interface Internship extends Document {
    int_student: Types.ObjectId;         // ref vers Students
    int_company: Types.ObjectId;         // ref vers Compagnys
    int_startdate: Date;
    int_enddate: Date;
    int_position?: string;
    int_missions?: string;
    int_evaluation?: string;
    int_deletes: "true"|"false",
    create_ui: Types.ObjectId;
    update_ui: Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const InternshipSchema = new Schema<Internship>(
    {
        int_student: { type: Schema.Types.ObjectId, ref: "Students", required: true },
        int_company: { type: Schema.Types.ObjectId, ref: "Compagnys", required: true },
        int_startdate: { type: Date, required: true },
        int_enddate: { type: Date, required: true },
        int_position: { type: String },
        int_missions: { type: String },
        int_evaluation: { type: String },
        int_deletes: {
            type: String,
            enum: ["true", "false"],
            default: "false",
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

export default mongoose.models.Internships || mongoose.model<Internship>("Internships", InternshipSchema);
