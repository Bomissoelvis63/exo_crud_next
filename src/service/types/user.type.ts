export interface IUser {
    user_firstName: string;
    user_lastName: string;
    user_email: string;
    user_password: string;
    user_phone?: string;
    user_address?: string;
    user_avatar_url?: string;
    user_role: string;
    user_nature: "student" | "school" | "company";
    user_type: "lambdaUsers" | "adminUsers";
    user_deleted: boolean;
    createdAt: Date;
    updatedAt: Date;
}