// data.ts

// Définir un type pour les livres
export interface Book {
    id: number;
    title: string;
    genre: string;
    date: string; // au format ISO : "2023-01-01"
}

export interface ColHeaderTable {
    key: keyof Book;
    col: string;
}

// Définir les colonnes du tableau
export const colTable: ColHeaderTable[] = [
    // { key: "id", col: "ID" },
    { key: "title", col: "TITRE" },
    { key: "genre", col: "GENRE" },
    { key: "date", col: "DATE DE PUBLICATION" }
]

// Genres pour les livres
// const GENRES = ["Fantasy", "Science Fiction", "Romance", "Thriller", "Non-Fiction"];

// Générer une liste de 40 livres
export const books: Book[] = [
    { id: 1, title: "ELVIS", genre: "TATA", date: "14/02/2002" },
    { id: 1, title: "ELVIS", genre: "TATA", date: "14/02/2002" },
    { id: 1, title: "ELVIS", genre: "TATA", date: "14/02/2002" },
    { id: 1, title: "ELVIS", genre: "TATA", date:"14/02/2002"},
];
















// export const books: Book[] = Array.from({ length: 40 }, (_, index) => {
//     const id = index + 1;
//     const title = `Book Title ${id}`;
//     const genre = GENRES[index % GENRES.length];
//     const date = new Date(2023, index % 12, (index % 28) + 1)
//         .toISOString()
//         .split("T")[0]; // Format YYYY-MM-DD

//     return { id, title, genre, date };
// });
