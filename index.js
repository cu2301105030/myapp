const { MongoClient } = require("mongodb");

const uri = "mongodb://2301105030eq_db_user:o0qSVaJ5xv8zAcYj@ac-2sqc7yr-shard-00-00.cpg6myk.mongodb.net:27017,ac-2sqc7yr-shard-00-01.cpg6myk.mongodb.net:27017,ac-2sqc7yr-shard-00-02.cpg6myk.mongodb.net:27017/?ssl=true&replicaSet=atlas-13r59d-shard-0&authSource=admin&appName=my-app-db";
const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("MongoDBへの接続に成功しました！");

    const db = client.db("test_db");
    const collection = db.collection("test_collection");

    const result = await collection.insertOne({
      name: "Vue.js",
      type: "Framework",
      date: new Date(),
    });

    console.log(result.insertedId);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();