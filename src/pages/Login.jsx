import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/login", { username, password });
      localStorage.setItem("token", res.data.data.token);
      navigate("/checklists");
    } catch {
      alert("Login failed, please check your credentials.");
    }
  };

  const fields = [
    {
      name: "username",
      label: "Username",
      type: "text",
      value: username,
      onChange: (e) => setUsername(e.target.value),
      placeholder: "Enter your username"
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      value: password,
      onChange: (e) => setPassword(e.target.value),
      placeholder: "Enter your password"
    }
  ];

  return (
    <AuthForm
      title="Welcome Back"
      fields={fields}
      onSubmit={handleLogin}
      buttonText="Sign In"
      linkText="Don't have an account?"
      linkPath="/register"
      linkLabel="Sign Up"
    />
  );
}