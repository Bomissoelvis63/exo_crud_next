import Link from "next/link"
import Button from "@/app/components/ui/button/Button"



export default function HeaderComponent() {
    return (<header className="headerApp  bg-white shadow-sm">
        <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-2xl font-bold text-blue-600 hover:text-blue-800">
                ic-STAGE
            </Link>
            <div className="space-x-4">
                <Link href="#features" className="text-gray-600 hover:text-blue-600">
                    Fonctionnalités
                </Link>
                <Link href="#benefits" className="text-gray-600 hover:text-blue-600">
                    Avantages
                </Link>
                <Link href="/testslug" className="text-gray-600 hover:text-blue-600">
                    <Button variant="outline">Se connecter</Button>
                </Link>
                <Link href="auth/signin" className="text-blue-600 hover:text-blue-800">
                    <Button>S&rsquo;inscrire</Button>
                </Link>
            </div>
        </nav>
    </header>);
}