import { BrowserRouter, Routes, Route } from "react-router-dom"; //this line is used in almost every React app that has multiple pages
// You are bringing tools (components) from a library.. Library here is: react-router-dom
// This library helps you:Create multiple pages in React (without reloading)
//BrowserRouter is a component INSIDE the library react-router-dom 
//✔ BrowserRouter , Routes,  Route,  useNavigate, Navigate 

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Todo from "./pages/Todo";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

//BrowserRouter. Main controller of routing.It wraps your entire app.Tracks URL (like /login, /todo).Decides which page to show.Enables navigation without refresh

//  Routes.. Container for all routes
//  Think:"List of all pages"

//  Route:Defines ONE page
// Example:
// <Route path="/login" element={<Login />} />
// If URL = /login → show Login component

// WHAT HAPPENS INTERNALLY
// User types URL → /login
//         ↓
// BrowserRouter reads URL
//         ↓
// Routes checks matching path
//         ↓
// Route("/login") matched
//         ↓
// Login component renders
