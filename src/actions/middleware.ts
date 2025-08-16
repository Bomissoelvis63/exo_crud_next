// middleware.ts
export { auth as middleware } from "@/actions/signin-auth/auth";

export const config = {
    matcher: [
        "/profile/:path*", 
        "/dashboard/:path*"
    ], // routes protégées
};
