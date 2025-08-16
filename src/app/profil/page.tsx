// src/app/dashboard/page.tsx
import { getCurrentUser } from "@/actions/getCurrentUser";
export default async function DashboardPage() {
    const user = await getCurrentUser();

    if (!user) {
        return <p>Non authentifié</p>;
    }

    return <h1>Bienvenue {user.user_firstName}</h1>;
}
