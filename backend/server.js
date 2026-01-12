import express from 'express';
import 'dotenv/config'; 
import { MongoClient, ObjectId } from 'mongodb';
import bodyParser from 'body-parser';
import cors from 'cors';

// Connection URL
const url = 'mongodb://127.0.0.1:27017'; // Using IP instead of localhost for stability
const client = new MongoClient(url);
const dbName = 'PassOP';

const app = express();
const port = process.env.PORT || 3000;

// Middleware 
app.use(cors()); // Allows your Vite frontend (port 5173) to talk to this backend
app.use(bodyParser.json());

// Connect to Database
await client.connect();
const db = client.db(dbName);
console.log("Connected successfully to MongoDB");

// --- API Routes ---

// 1. Get all passwords
app.get('/', async (req, res) => {
    const collection = db.collection('documents');
    const findResult = await collection.find({}).toArray();
    res.json(findResult);
});

// 2. Save a password
app.post('/', async (req, res) => {
    const collection = db.collection('documents');
    const password = req.body;
    const findResult = await collection.insertOne(password);
    res.send({ success: true, result: findResult });
});

// 3. Delete a password by ID
app.delete('/:id', async (req, res) => {
    const collection = db.collection('documents');
    // Using ObjectId is mandatory for MongoDB deletion to work
    const findResult = await collection.deleteOne({ _id: new ObjectId(req.params.id) });
    res.json(findResult);
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});