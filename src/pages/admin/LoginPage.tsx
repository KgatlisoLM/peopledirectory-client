import { useState, type SyntheticEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("admin@peopledirectory.com");
  const [password, setPassword] = useState("Admin123!");
  const [error, setError] = useState("");

  async function handleSubmit(event: SyntheticEvent) {
    event.preventDefault();
    setError("");

    try {
      await login(email, password);
      navigate("/admin/people");
    } catch {
      setError("Invalid email or password.");
    }
  }

  return (
    <section className="card form-card">
      <h1>Admin Login</h1>
      <p>Seed user: admin@peopledirectory.com / Admin123!</p>

      <form onSubmit={handleSubmit}>
        <label>Email</label>
        <input
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Login</button>
      </form>
    </section>
  );
}
