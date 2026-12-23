require('dotenv').config({ path: './giftlink-backend/.env' });
const { MongoClient } = require('mongodb');

const url = process.env.MONGO_URL || 'mongodb://127.0.0.1:27017';
const dbName = 'giftdb';
const collectionName = 'gifts';

const data = Array.from({ length: 16 }, (_, i) => ({
  id: String(i + 1),
  name: `Gift Item ${i + 1}`,
  category: i % 2 === 0 ? 'Living Room' : 'Bedroom',
  condition: i % 3 === 0 ? 'New' : 'Like New',
  posted_by: '12345',
  zipcode: '10001',
  date_added: Math.floor(Date.now() / 1000),
  age_days: i + 1,
  age_years: Number(((i + 1) / 365).toFixed(2)),
  description: `Household item number ${i + 1} available for free.`,
  image: `/images/item${i + 1}.jpg`
}));

async function loadData() {
  const client = new MongoClient(url);
  try {
    await client.connect();
    console.log('Connected successfully to server');
    const db = client.db(dbName);
    const collection = db.collection(collectionName);
    const existing = await collection.find({}).toArray();
    if (existing.length === 0) {
      const insertResult = await collection.insertMany(data);
      console.log('Inserted documents:', insertResult.insertedCount);
    } else {
      console.log('Gifts already loaded in DB:', existing.length);
    }
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

loadData();
