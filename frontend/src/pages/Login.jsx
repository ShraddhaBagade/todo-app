import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async () => {
    // This function runs when user clicks Login button..async → allows you to use await for API calls...Think: “When user clicks login → run this function”

    try { //If something goes wrong → goes to catch
      if (!email || !password) {  //!email means email is empty  || means OR
        alert("Please fill all fields");
        return; //Stops the function...Prevents API call if inputs are empty
      }

      const res = await axios.post("http://localhost:3000/user/signin", {
        email,
        password,
      });
// Sends a POST request to backend... URL: /user/signin...Data sent: email: email, password: password
// What backend does:Checks if user exists.Checks password..If correct → sends back token...That token is stored in res



      localStorage.setItem("token", res.data.token);

//       Saves token in browser storage...Key: "token" → name of storage key...Value:res.data.token → token from backend
// Why store token?Because later:You’ll send this token to backend
// Backend will verify user is logged in...Used for protected routes like /todo

      navigate("/todo"); //Redirects user to Todo page...Means: login successful → go to dashboard
    } catch (err) { //Runs if login fails (wrong password / user not found)
      alert(err.response?.data?.msg || "Login failed"); //Shows backend error message if available..If not → shows "Login failed"
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-500 to-purple-600">

      <div className="bg-white p-8 rounded-2xl shadow-2xl w-96">
        
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-800">
          Welcome Back 
        </h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-4 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Login
        </button>

        <p className="text-center mt-4 text-gray-600">
          New user?{" "}
          <span
            onClick={() => navigate("/")}
            className="text-blue-500 cursor-pointer hover:underline"
          >
            Signup
          </span>
        </p>

      </div>
    </div>
  );
}

export default Login;