// create exemple layout.tsx
import HeaderComponent from "@/app/components/headercomponent/HeaderComponent";
import FooterComponent from "@/app/components/footercomponent/FooterComponent";


export default function TestSlugLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="bg-gray-100 min-h-screen flex flex-col">
            <HeaderComponent />
            <main className="flex-1 container mx-auto px-4 py-8">
                {children}
            </main>
            <FooterComponent />
        </div>
    );
}