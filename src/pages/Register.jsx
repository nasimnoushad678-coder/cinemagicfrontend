import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    await api.post("users/register/", form);

    // ✅ Mark user registered
    localStorage.setItem("registered", "true");

    alert("Registration successful");
    navigate("/login");

  } catch (err) {
    alert("Registration failed");
  }
};

  return (
    <div className="flex justify-center mt-10">
      <form onSubmit={handleSubmit} className="w-80 space-y-4">
        <h2 className="text-xl font-bold">Register</h2>

        <input
          type="text"
          name="username"
          placeholder="Username"
          onChange={handleChange}
          className="w-full border p-2"
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full border p-2"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full border p-2"
        />

        <button className="bg-black text-white w-full p-2">
          Register
        </button>
      </form>
    </div>
  );
}

export default Register;