import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Login = ({ setToken }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(`${process.env.REACT_APP_API_URL}/auth/login`, {
        email,
        password
      });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token); // update App state
      navigate("/"); // go to TaskList
    } catch (err) {
      alert(err.response?.data?.message || "Error logging in");
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Login</h2>
      <input 
        type="email" 
        placeholder="Email" 
        value={email} 
        onChange={e => setEmail(e.target.value)} 
        required 
      />
      <input 
        type="password" 
        placeholder="Password" 
        value={password} 
        onChange={e => setPassword(e.target.value)} 
        required 
      />
      <button type="submit">Login</button>
      
      <p>
        Don't have an account?{" "}
        <span 
          style={{ color: "blue", cursor: "pointer" }} 
          onClick={() => navigate("/register")}
        >
          Register here
        </span>
      </p>
    </form>
  );
};

export default Login;
