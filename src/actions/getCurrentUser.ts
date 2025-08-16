import dbConnect from "@/service/dbconnection";
import Users from "@/service/models/user.model";
import { IUser } from "@/service/types/user.type";

export async function getCurrentUser(email: string): Promise<IUser | null> {
    await dbConnect();


    const currentUser = await Users.findOne({ user_email: email }).lean<IUser>();
    if (!currentUser) return null;

    return {
        ...currentUser,
        createdAt: currentUser.createdAt,
        updatedAt: currentUser.updatedAt,
    };
}
