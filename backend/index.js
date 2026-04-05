require("dotenv").config(); // /Loads environment variables from a .env file into your app.

const express = require("express"); //Imports the Express framework..->Express helps you create a server easily (routes, APIs, etc.)..->Think of Express as: the engine of your backend

const cors = require("cors"); //Imports CORS middleware Allows your frontend (React app) to talk to backend..Without it → browser blocks requests

const app = express(); //Creates your Express app--> This is your main server object.. Think of it as:“Hey Express, start my backend app”

const PORT = process.env.PORT; //Gets the port number from .env

const userRoutes = require("./routes/userRoutes");
const todoRoutes = require("./routes/todoRoutes");
//Import route files.....userRoutes → handles signup/login..--todoRoutes → handles todo CRUD

app.use(express.json()); //Middleware to read JSON from requests.→ reads JSON from frontend..Converts JSON body into usable data..req.body becomes usable-> Route runs

app.use(cors()); //Enables cross-origin requests...Allows frontend (React) to call backend API

// These both run for every request
// app.use() = “Apply something to every request 
// app.use() is used to: Add middleware (global functions), Connect routes, Modify request/response before it reaches your logic

app.use("/user", userRoutes); //Mounts user routes-->IF URL starts with /user → send request to userRoutes-->router.post("/signup") runs::If router.post("/signup")  Final API becomes: /user/signup

app.use("/todos", todoRoutes); //Mounts todo routes..-> Example: router.get("/") Final API:/todos/

app.listen(PORT, () => {
  console.log("Server started on", PORT);
});
//Starts the server..Server listens for requests on the given port
