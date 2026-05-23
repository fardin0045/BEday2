const { MongoClient } = require('mongodb');
// Connection URL
const url = 'mongodb://localhost:27017'; // Replace with your MongoDB URI
const client = new MongoClient(url);

async function dbConnection() {
   // Connect to the server
   await client.connect();
   console.log('Connected successfully to server');
   const db = client.db("studentDatabase"); // Replace with your database name
   
   // Perform operations here
   return db;
}
module.exports ={dbConnection}