// /components/withAuth.tsx
"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function withAuth<P extends object>(
    Component: React.ComponentType<P>
) {
    return function ProtectedComponent(props: P) {
        const { data: session, status } = useSession();
        const router = useRouter();

        useEffect(() => {
            if (status === "unauthenticated") {
                router.push("/auth/signin"); // 🚀 redirige si pas connecté
            }
        }, [status, router]);

        if (status === "loading") {
            return <p>Chargement...</p>; // spinner ou loader
        }

        if (status === "authenticated") {
            return <Component {...props} />;
        }

        return null;
    };
}
