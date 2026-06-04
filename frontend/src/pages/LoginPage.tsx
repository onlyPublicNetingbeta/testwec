import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginPage() {

  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("1234");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const auth = useAuth();

  async function submit(
    e: React.FormEvent<HTMLFormElement>
  ) {

    e.preventDefault();

    setError("");

    if (!username.trim()) {
      setError("Ingrese usuario");
      return;
    }

    if (!password.trim()) {
      setError("Ingrese contraseña");
      return;
    }

    try {

      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            username,
            password
          })
        }
      );

      if (!response.ok) {
        setError("Credenciales inválidas");
        return;
      }

      const data = await response.json();

      auth.login(
        username,
        data.access_token,
        data.refresh_token
      );

      navigate("/");

    } catch {

      setError(
        "No fue posible conectar con el servidor"
      );

    } finally {

      setLoading(false);

    }
  }

  return (
    <div className="login-page">

      <form
        className="login-form"
        onSubmit={submit}
      >

        <h1>Numbers App</h1>

        <input
          placeholder="Usuario"
          value={username}
          onChange={(e) =>
            setUsername(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          type="submit"
          disabled={loading}
        >
          {loading
            ? "Ingresando..."
            : "Entrar"}
        </button>

        {error && (
          <p className="error">
            {error}
          </p>
        )}

      </form>

    </div>
  );
}
