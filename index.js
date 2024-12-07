const express = require("express");
const cors = require("cors");
require("dotenv").config();
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const port = process.env.PORT || 8000;

const app = express();

// middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.wnw5g.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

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
    // await client.connect();

    const reviewsCollection = client.db("game-reviews").collection("reviews");

    const watchListCollection = client.db("game-reviews").collection("WatchList");

    // get method for getting all height rated data
    app.get("/addReviews", async (req, res) => {
      const result = await reviewsCollection
        .find()
        .sort({ rating: 1 })
        .limit(6)
        .toArray();
      res.send(result);
    });

    //get method for getting all reviews data
    app.get("/allReviews", async (req, res) => {
      const result = await reviewsCollection.find().toArray();
      res.send(result);
    });

    //get method for getting one allReviews data
    app.get("/allReviews/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await reviewsCollection.findOne(query);
      res.send(result);
    });

    // delete method from delete allReviews
    app.delete("/allReviews/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await reviewsCollection.deleteOne(query);
      res.send(result);
    });

    app.put("/allReviews/:id", async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updateReview = req.body;
      const reviews = {
        $set: {
          photo: updateReview.photo,
          title: updateReview.title,
          description: updateReview.description,
          rating: updateReview.rating,
          sal: updateReview.sal,
          genres: updateReview.genres,
          email: updateReview.email,
          userName: updateReview.userName,
        },
      };
      const result = await reviewsCollection.updateOne(
        filter,
        reviews,
        options
      );
      res.send(result);
    });

    // get method for getting one details data 
    app.get("/addReviews/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await reviewsCollection.findOne(query);
      res.send(result);
    });

    // post method for creating data
    app.post("/addReviews", async (req, res) => {
      const data = req.body;
      const result = await reviewsCollection.insertOne(data);
      res.send(result);
    });


    //watchList collection start from here
    app.get('/watchList', async(req, res) => {
      const result = await watchListCollection.find().toArray()
      res.send(result)
    })
    
    //get method for getting one data for watchList 
    app.get('/watchList/:id', async(req, res) => {
      const id = req.params
      const query = {_id: new ObjectId(id)}
      const result =await watchListCollection.findOne(query)
      res.send(result)
    })

    // delete method for delete from watchList 
    app.delete('/watchList/:id', async(req, res) => {
      const id = req.params.id 
      const query = {_id: new ObjectId(id)}
      const result = await watchListCollection.deleteOne(query)
      res.send(result)
    })

    app.post('/watchList', async(req, res) => {
      const newWatchList = req.body
      const result = await watchListCollection.insertOne(newWatchList)
      res.send(result)
    })

    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

app.get("/", (req, res) => {
  res.send("Game review is running");
});

app.listen(port, () => {
  console.log(`Game server is running on PORT ${port}`);
});
