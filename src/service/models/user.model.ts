import mongoose, { Schema, Document, Model } from "mongoose";
import { IUser } from "../types/user.type";

// Interface TypeScript (au singulier)
type IUserDocument = IUser & Document;


// Schéma Mongoose
const UserSchema = new Schema<IUserDocument>(
    {
        user_firstName: {
            type: String,
            required: [true, "Veuillez fournir un nom."],
            maxlength: 100,
        },
        user_lastName: {
            type: String,
            required: [true, "Veuillez fournir un nom."],
            maxlength: 100,
        },
        user_email: {
            type: String,
            required: [true, "Veuillez fournir une adresse email."],
            unique: true,
            match: [/\S+@\S+\.\S+/, "Adresse email invalide."],
        },
        user_password: {
            type: String,
            required: [true, "Veuillez fournir un mot de passe."],
            minlength: 6,
        },
        user_phone: String,
        user_address: String,
        user_avatar_url: String,
        user_role: {
            type: String,
            default: "user",
        },
        user_nature: {
            type: String,
            enum: ["student", "school", "company"],
            required: true,
        },
        user_type: {
            type: String,
            enum: ["lambdaUsers", "adminUsers"],
            required: true,
        },
        user_deleted: {
            type: Boolean,
            default: false,
            required: true,
        },
    },
    {
        timestamps: true,
        toJSON: { virtuals: true },
        toObject: { virtuals: true },
    }
);

//
// Virtuals (relations inversées)
//

// Étudiants créés par cet utilisateur
UserSchema.virtual("user_students_created", {
    ref: "Students",
    localField: "_id",
    foreignField: "create_ui",
});

// Écoles modifiées par cet utilisateur
UserSchema.virtual("user_schools_updated", {
    ref: "Schools",
    localField: "_id",
    foreignField: "update_ui",
});

// Entreprises créées par cet utilisateur
UserSchema.virtual("user_companies_created", {
    ref: "Company",
    localField: "_id",
    foreignField: "create_ui",
});

//
// Export du modèle
//
const Users: Model<IUserDocument> =
    mongoose.models.Users || mongoose.model<IUserDocument>("Users", UserSchema);

export default Users;
