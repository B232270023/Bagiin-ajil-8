import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    const users =
      JSON.parse(localStorage.getItem("users")) || [];

    const found =
      users.find(
        u => u.email === email && u.password === password
      );

    if (!found) {
      alert("Invalid credentials");
      return;
    }

    localStorage.setItem(
      "currentUser",
      JSON.stringify(found)
    );

    if (found.role === "author") {
      navigate("/author");
    }
    else if (found.role === "librarian") {
      navigate("/librarian");
    }
    else {
      navigate("/user");
    }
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
          maxWidth: "450px",
          margin: "auto"
        }}
      >

        <h1>📚 AI Book System</h1>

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

        <button
          onClick={handleLogin}
          style={{
            background: "#2563eb",
            color: "white",
            width: "100%"
          }}
        >
          Login
        </button>

        <p>
          No account?
          <Link to="/register"> Register</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;
