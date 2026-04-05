require("dotenv").config(); //Loads variables from .env file So you can use:---process.env.JWT_SECRET
const express = require("express"); //Imports Express (backend framework)
const router = express.Router(); //Creates a mini route handler
const jwt = require("jsonwebtoken"); //Library to:create tokens and verify tokens

const JWT_SECRET = process.env.JWT_SECRET; //Gets secret key from .env and Used for: creating token and verifying token

let users = []; //Stores users in memory - Important: Data will be lost when server restarts

//  Middleware --->auth = ID card checker..-->ONLY logged-in users can access protected routes
function auth(req, res, next) {
  //Middleware function --Runs BEFORE protected routes
  try {
    const token = req.headers.token; //Takes token from request headers
    if (!token) {
      //if token not added
      return res.status(401).json({
        msg: "Token missing",
      });
    }

    const decoded = jwt.verify(token, JWT_SECRET); //Checks if token is valid and If valid → extracts data (email)
    req.user = decoded; //"Attach user information to the request object..eg:--req.user = { email: "abc@gmail.com" }"
    console.log(decoded); //Prints decoded data (for debugging)
    next(); //Moves request to next step (route handler)
  } catch (error) {
    //If token is invalid → error comes here
    res.status(401).json({
      //Sends error response
      msg: "invalid token or expired",
      error: error,
    });
  }
}

// Get current user
router.get("/", auth, (req, res) => {
  res.json({
    msg: "Get Users",
  });
});

//Signup
router.post("/signup", (req, res) => {
  //POST request for signup
  try {
    const email = req.body.email;
    const password = req.body.password;
    //Gets data from request body

    users.push({ email: email, password: password });
    //Saves user in array

    res.json({
      //Sends success message
      msg: "Signedup Successfully",
    });
    console.log(users); //Prints all users (for debugging)
  } catch (error) {
    res.status(500).json({
      msg: "Error signing up",
      error: error,
    });
  }
});

//Signin(Login);
router.post("/signin", (req, res) => {
  //Login route
  try {
    const email = req.body.email;
    const password = req.body.password;
    //Gets login data
    const user = users.find(
      (user) => user.email === email && user.password === password,
    );

    //Checks if user exists

    if (user) {
      //If user found
      const token = jwt.sign({ email: email }, JWT_SECRET);
      //Creates token with: { email: email };Token = identity proof
      res.json({
        msg: "User Signedin Successfully",
        token: token,
      });

      //Sends token to frontend
    }
  } catch (error) {
    res.status(500).json({
      msg: "Error signing in",
      error: error,
    });
  }
});

module.exports = router;
//Exports this file So you can use it in index.js:
