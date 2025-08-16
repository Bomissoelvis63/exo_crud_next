// /actions/requireAuth.ts
import { auth } from "@/actions/signin-auth/auth";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/actions/getCurrentUser";
import { IUser } from "@/service/types/user.type";

export async function requireAuth(): Promise<IUser> {
    const session = await auth();
    if (!session?.user?.email) {
        redirect("/auth/signin"); // 🚀 redirection auto
    }

    const currentUser = await getCurrentUser(session.user.email);
    if (!currentUser) {
        redirect("/auth/signin"); // 🚀 si l'utilisateur n'existe plus en DB
    }

    return currentUser;
}
