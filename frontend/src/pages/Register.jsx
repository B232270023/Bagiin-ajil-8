import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");

  const handleRegister = () => {

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    users.push({
      name,
      email,
      password,
      role
    });

    localStorage.setItem(
      "users",
      JSON.stringify(users)
    );

    alert("Registered Successfully");

    navigate("/");
  };

  return (
    <div style={{ padding: "30px" }}>

      <button
        onClick={() => window.history.back()}
        style={{ marginBottom: "20px" }}
      >
        ⬅ Back
      </button>

      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "20px",
          maxWidth: "500px",
          margin: "auto"
        }}
      >

        <h1>Create Account</h1>

        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="author">Author</option>
          <option value="librarian">Librarian</option>
          <option value="user">User</option>
        </select>

        <button
          onClick={handleRegister}
          style={{
            background: "#16a34a",
            color: "white",
            width: "100%"
          }}
        >
          Register
        </button>

      </div>

    </div>
  );
}

export default Register;
