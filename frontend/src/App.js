import React, { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Login from "./components/Login";
import Register from "./components/Register";
import TaskList from "./components/TaskList";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  return (
    <Routes>
      {!token && <Route path="/login" element={<Login setToken={setToken} />} />}
      {!token && <Route path="/register" element={<Register setToken={setToken} />} />}
      {token && <Route path="/" element={<TaskList setToken={setToken} />} />}
      <Route path="*" element={<Navigate to={token ? "/" : "/login"} />} />
    </Routes>
  );
}

export default App;
