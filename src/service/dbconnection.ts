import mongoose, { Mongoose } from "mongoose";

// Déclaration globale propre
declare global {
    var mongooseGlobal: {
        conn: Mongoose | null;
        promise: Promise<Mongoose> | null;
    };
}

// Utilisation du cache global
let cached = globalThis.mongooseGlobal;

if (!cached) {
    cached = globalThis.mongooseGlobal = { conn: null, promise: null };
}

async function dbConnect(): Promise<Mongoose> {
    const MONGODB_URI = process.env.MONGODB_URI;

    if (!MONGODB_URI) {
        throw new Error(
            "Please define the MONGODB_URI environment variable in .env.local"
        );
    }

    if (cached.conn) return cached.conn;

    if (!cached.promise) {
        cached.promise = mongoose.connect(MONGODB_URI, {
            bufferCommands: false,
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (err) {
        cached.promise = null;
        throw err;
    }

    return cached.conn;
}

export default dbConnect;
