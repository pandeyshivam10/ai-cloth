import mongoose, { Mongoose } from 'mongoose';

// Define the structure of the cached object to ensure type safety
interface Cache {
    conn: Mongoose | null;
    promise: Promise<Mongoose> | null;
}

// 1. Extend the global object with our cache property
declare global {
    // eslint-disable-next-line no-var
    var mongooseCache: Cache | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-cloth';

if (!MONGODB_URI) {
    throw new Error('Please define the MONGODB_URI environment variable inside .env');
}

// 2. Initialize or retrieve the cached object
// The "as Cache" asserts the type, making sure TypeScript knows the structure.
let cached: Cache = global.mongooseCache || { conn: null, promise: null }; 

// If not initialized, set it on the global object for persistence
if (!global.mongooseCache) {
    global.mongooseCache = cached;
}

async function connectDB(): Promise<Mongoose> {
    // 3. Return existing connection immediately
    if (cached.conn) {
        return cached.conn;
    }

    // 4. Initiate connection promise if one is not in progress
    if (!cached.promise) {
        const opts = {
            bufferCommands: false,
        };

        // Note: mongoose.connect returns a promise that resolves to the Mongoose instance
        cached.promise = mongoose.connect(MONGODB_URI, opts);
    }

    // 5. Wait for the promise to resolve and store the connection
    try {
        // We ensure we store the resolved Mongoose instance (type Mongoose)
        cached.conn = await cached.promise;
    } catch (e) {
        // If connection fails, reset the promise to allow a retry on the next call
        cached.promise = null;
        throw e;
    }

    return cached.conn;
}

export default connectDB;