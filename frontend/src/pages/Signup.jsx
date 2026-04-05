import { useState } from "react";
//A hook from React. To store and manage data inside your component. You use it to store email and password. Whenever the state changes → React re-renders the UI.

import axios from "axios";
//A library to make HTTP requests (API calls).To send data to your backend server. You use it to send signup data (email, password). It connects your frontend to backend.

import { useNavigate } from "react-router-dom";
//  It is A hook for navigation.  To move between pages without reloading. In your case: After signup → go to login page. Effect on page: Smooth page switching.

function Signup() {
  const [email, setEmail] = useState("");
  //email → stores user input...setEmail → updates it...  "" → initial value (empty)  ...When user types → email updates

  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  //Creates a function to change pages...You’ll use this like: navigate("/login");

  const handleSignup = async () => {
    //Function that runs when user clicks Signup button...async → allows using await for API calls
    try {
      if (!email || !password) {
        alert("Please fill all fields");
        return; //Stops function execution Prevents API call if data is missing
      }

      await axios.post("http://localhost:3000/user/signup", {
        //Sends POST request to backend.URL..Data sent:
        email,
        password,
      });
      //What happens: User clicks signup This line sends data to backend.. Backend creates user

      alert("Signup successful"); //Shows success message after API works
      navigate("/login"); // Redirects user to login page
    } catch (err) {
      //Runs if API fails
      alert(err.response?.data?.msg || "Error signing up");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-green-400 to-blue-500">

      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96">

        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
         Signup
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleSignup}
          className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
        >
          Signup
        </button>

        <p className="text-center mt-4 text-gray-600">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-green-500 cursor-pointer hover:underline"
          >
            Login
          </span>
        </p>

      </div>
    </div>
  );
}

export default Signup;
