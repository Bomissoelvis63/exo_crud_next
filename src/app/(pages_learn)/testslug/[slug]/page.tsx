import React from "react";
import Link from "next/link";
import Button from "@/app/components/ui/button/Button";
import { books } from "../data";

export default async function BookPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const bookId = parseInt(slug, 10);
  if (isNaN(bookId)) {
    return <div className="text-center">ID de livre invalide</div>;
  }

  const book = books.find((b) => b.id === bookId);
  if (!book) {
    return <div className="text-center">Livre non trouvé</div>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="bg-gray-100 py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">Détails du Livre</h1>
            <p className="text-lg mb-8">Voici les détails du livre sélectionné.</p>
          </div>
          {/* create a beautiful detail */}
          <div className="container mx-auto px-4">
            <div className="bg-white shadow-md rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">{book.title}</h2>
              <p className="text-gray-700 mb-4">title: {book.title}</p>
              <p className="text-gray-700 mb-4">genre: {book.genre}</p>
              <p className="text-gray-700 mb-4">Année de publication: {book.date}</p>
              <Link href="/testslug" className="text-blue-600 hover:text-blue-800">
                <Button>Retour à la liste des livres</Button>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
