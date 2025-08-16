// create page testslug/page.tsx
import React from "react";
import Link from "next/link";
// import TestSlugLayout from "./layout";
import Button from "@/app/components/ui/button/Button";
import { books } from "./data"; // Import the books data
import { colTable } from "./data";
import BooksTable from "@/app/components/bookstable/BooksTable"; // Import the BooksTable component


export default function TestSlugPage() {

    return (
        <div className="flex flex-col min-h-screen">

            <main className="flex-grow">
                <section className="bg-gray-100 py-20">
                    <div className="container mx-auto px-4 text-center">
                        <h1 className="text-3xl md:text-4xl font-bold mb-6">Page de Test</h1>
                        <p className="text-lg mb-8">
                            Ceci est une page de test pour démontrer la structure de l&rsquo;application.
                        </p>
                        <Link href="/" className="text-blue-600 hover:text-blue-800">
                            <Button>Retour à l&rsquo;accueil</Button>
                        </Link>
                    </div>
                </section>
                {/* Create table of books */}
                <section className="py-20">
                    <div className="container mx-auto px-4">
                        <h2 className="text-2xl font-bold text-center mb-8">Liste des Livres</h2>
                        <BooksTable
                            colTable={colTable}
                            books={books}
                        />
                    </div>
                </section>

            </main>

        </div>
    );
}