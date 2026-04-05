require("dotenv").config();
//Loads secrets from .env..You’re using it for JWT_SECRET.Keeps secrets out of code (security)
const express = require("express");
const router = express.Router();
//Creates a router..->Instead of using app, we use router..This file handles only /todos routes..Creates a mini app (router)..Instead of handling everything in app.js..You split features into files
const jwt = require("jsonwebtoken");
//Used for: Creating tokens (login) and Verifying tokens (protected routes)

const JWT_SECRET = process.env.JWT_SECRET;
//Secret key used to decode token...This key is used to: Sign token (during login)..Verify token (here in auth)..If secret is wrong → token becomes invalid

let todos = [];
//Temporary storage (array)Stored in RAM... Important:Data is NOT saved permanently..Server restart = all todos gone

//  Middleware (same as user) Middleware = function that runs before route
function auth(req, res, next) {
  //This runs before protected routes
  try {
    const token = req.headers.token; //Gets token from request headers
    const decoded = jwt.verify(token, JWT_SECRET);
    //Checks: Is token valid?..If yes → extract data (like email)
    //Verifies: Token is real? Not expired?  If valid: decoded = { email: "abc@gmail.com" }

    req.user = decoded;
    //Attach user info to request..Now in any route:Attaches user data to request.. Now every route can use: req.user.email

    next(); //Moves to next step (actual route) Pass control to next function (route handler)
  } catch (error) {
    res.status(401).json({
      //If token invalid or missing → block request
      msg: "Invalid token",
    });
  }
}

//  Create Todo
router.post("/create", auth, (req, res) => {
  //Creates a POST API endpoint...-> URL:/todos/create..->auth → middleware runs before this function..Meaning: Only logged-in users can create todos
  try {
    //If anything breaks → goes to catch
    console.log("Create route hit");
    //Debug log (helps you see in terminal if API is called)
    let { tasks, task } = req.body;
    //Extracts data from request body.. Possible inputs: { "task": "Study" } OR { "tasks": ["Study", "Gym"] }

    if (task) {
      tasks = [task]; //If user sends single task, convert to array
    }

    if (!Array.isArray(tasks)) {
      //Ensures tasks is actually an array
      return res.status(400).json({
        //Stops execution if invalid input
        msg: "tasks should be an array",
      });
    }

    const newTodos = tasks.map((t) => ({
      //Loop through each task
      id: Date.now() + Math.random(), //Creates unique ID Date.now() → current timestamp and Math.random() → adds uniqueness
      task: t, //Stores actual task text
      email: req.user.email, //Stores owner of todo .. Ensures user separation...Without this → all users see all todos
    }));

    todos.push(...newTodos); //Adds all new todos into array---> ... = spread operator...Adds multiple items at once

    res.json({
      //Sends success response
      msg: "Todos created",
      todos: newTodos,
    });
  } catch (error) {
    console.log("ERROR:", error); //Logs error for debugging
    res.status(500).json({
      //Sends error response
      msg: "Internal server error",
    });
  }
});

//  Get All Todos (ONLY USER'S TODOS)
router.get("/getall", auth, (req, res) => {
  const userTodos = todos.filter((todo) => todo.email === req.user.email); //Filters only current user’s todos... Logic: Compare each todo’s email...Match with logged-in user

  res.json({
    //Sends filtered todos
    todos: userTodos,
  });
});

//  Delete One
router.delete("/delete/:id", auth, (req, res) => {
  const id = Number(req.params.id);
  //Extracts ID from URL...req.params.id is string → convert to number

  todos = todos.filter(
    //Rebuilds array by filtering
    (todo) => !(todo.id === id && todo.email === req.user.email),
  );

  //   /Keeps everything EXCEPT:  matching ID  AND matching user...Meaning:Delete only your own todo

  res.json({
    //Sends success message
    msg: "Todo deleted",
  });
});

//  Delete All (ONLY USER'S TODOS)
router.delete("/deleteall", auth, (req, res) => {
  todos = todos.filter((todo) => todo.email !== req.user.email);
  //   Keeps: todos NOT belonging to user
  // Removes: all current user’s todos

  res.json({
    msg: "All todos deleted",
  });
});

//  Update Todo
router.put("/update/:id", auth, (req, res) => {
  //Endpoint: PUT /todos/update/123
  const id = parseInt(req.params.id); //Get ID from URL
  const { task } = req.body; //New updated task

  const todo = todos.find((t) => t.id === id && t.email === req.user.email);
  //Finds: Correct ID.Belongs to user AND ensures it belongs to user..Important security step

  if (!todo) {
    //If no matching todo found
    return res.status(404).json({
      //Sends error
      msg: "Todo not found",
    });
  }

  todo.task = task; //Updates task value

  res.json({
    //Response:
    msg: "Todo updated",
    todo, //Sends updated todo
  });
});

module.exports = router;
//Export Router..Makes this file usable in main server
