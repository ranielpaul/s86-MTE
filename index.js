const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

// Port Number
const port = 4000;
const mongoUri = "mongodb+srv://admin:admin1234@b645-miranda.9rsgnb9.mongodb.net/MovieCatalogSystem";

if (!mongoUri) {
   throw new Error("MONGODB_URI is required. Set it in your .env file.");
}

// Server
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));

// MongoDB connection:
mongoose.connect(mongoUri)

// Monitor the status of the db connection:
db = mongoose.connection;
db.on("error", () => console.error("Connection to the db failed"));
db.once("open", () => console.log("Now connected to the MongoDB Atlas."));

//Routes Middleware
const movieRoutes = require("./routes/movie");
const userRoutes = require("./routes/user");


app.use("/movies", movieRoutes);
app.use("/users", userRoutes);

if(require.main === module){
   app.listen(port, () => {
       console.log(`API is now online on port ${port}`)
   });
}
