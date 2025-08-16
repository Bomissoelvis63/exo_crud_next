import { auth } from "@/actions/signin-auth/auth";

export default async function UserAvatar() {
    const session = await auth()

    if (!session?.user) return null

    return (
        <div>
            {/* create carde */}
            
            <span className="ml-2 text-sm font-medium">{session.user.name}</span>
        </div>
    )
}