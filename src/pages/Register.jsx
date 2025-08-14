import React, { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import AuthForm from "../components/AuthForm";

export default function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/register", { username, email, password });
      navigate("/login");
    } catch {
      alert("Registration failed, please try again.");
    }
  };

  const fields = [
    {
      name: "username",
      label: "Username",
      type: "text",
      value: username,
      onChange: (e) => setUsername(e.target.value),
      placeholder: "Choose a username"
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      value: email,
      onChange: (e) => setEmail(e.target.value),
      placeholder: "Enter your email"
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      value: password,
      onChange: (e) => setPassword(e.target.value),
      placeholder: "Create a password"
    }
  ];

  return (
    <AuthForm
      title="Create Account"
      fields={fields}
      onSubmit={handleRegister}
      buttonText="Sign Up"
      linkText="Already have an account?"
      linkPath="/login"
      linkLabel="Sign In"
    />
  );
}