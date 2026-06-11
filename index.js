const express = require('express')
const { MongoClient, ServerApiVersion, MongoCryptAzureKMSRequestError } = require('mongodb');
const app = express()
const cors = require("cors")
const dotenv = require("dotenv");
dotenv.config();
app.use(cors());
const port = process.env.PORT || 5000

app.use(express.json());

app.get('/', (req, res) => {
    res.send('Hello HireLoop Projected!');
})


const uri = process.env.MONGDODB_DATA_BASE_URI;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();

    const database = client.db("HireLoop_DB");
    const jobCollection = database.collection("JobCollection");


    //Data Base a data pawar jonne get korte hbe.
    app.get('/api/jobs', async(req, res) => {
      const query = {};

      if(req.query.companyId){
        query.companyId = req.query.companyId
      }
      if (req.query.status){
        query.status = req.query.status
      }

      const cursor = jobCollection.find(query);
      const result = await cursor.toArray()
      res.send(result)
    })


    //Data base a post korar jonne uploaded
    app.post("/api/jobs", async(req, res)=> {
        const jobs = req.body
        const result = await jobCollection.insertOne(jobs)
        res.send(result)
    })


    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})