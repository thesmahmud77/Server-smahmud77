const express = require("express");
const dotenv = require("dotenv");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");
dotenv.config();
const app = express();
app.use(cors());
const port = process.env.PORT || 8080;

const uri =
  "mongodb+srv://smahmud77:UR2iICn1VND7wWrY@cluster0.w4xj3al.mongodb.net/?appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    //     app.get("/projects", async (req, res) => {});
    const db = client.db("Smahmud77-My-Website");
    const projectCollection = db.collection("Portfolio-Projects");
    const technologyCollection = db.collection("Technology");

    // Get All Portfolio
    app.get("/portfolio", async (req, res) => {
      const cursor = projectCollection.find();
      const result = await cursor.toArray();
      console.log(result);
      res.send(result);
    });

    // Get Single Portfolio Data
    app.get("/portfolio/:projectId", async (req, res) => {
      const { projectId } = req.params;
      const query = { _id: new ObjectId(projectId) };
      const project = await projectCollection.findOne(query);
      res.send(project);
    });

    // Get All Technology Data
    app.get("/technology", async (req, res) => {
      const cursor = technologyCollection.find().sort({ category: 1 });
      const result = await cursor.toArray();
      res.send(result);
    });

    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!",
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
