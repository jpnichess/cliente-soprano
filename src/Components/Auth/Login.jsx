import { useState } from "react";
import { auth } from "../Firebase/Firebase";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "./auth.scss";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUpMode, setIsSignUpMode] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      let userCredential;

      if (isSignUpMode) {
        userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );
        alert("Conta criada com sucesso!");
      } else {
        userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
      }

      const user = userCredential.user;

      // ✅ Verifica se é o gestor
      if (user.email === "gestor@empresa.com") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError("Erro: " + err.message);
    }
  }

  // ✅ Login com Google também redireciona conforme o e-mail
  const handleGoogleLogin = async (e) => {
    e.preventDefault();
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;

      if (user.email === "gestor@empresa.com") {
        navigate("/admin");
      } else {
        navigate("/");
      }
    } catch (err) {
      setError("Erro ao logar com Google: " + err.message);
    }
  };

  return (
    <div className="login-container">
      <h1>{isSignUpMode ? "Criar Conta" : "Entrar"}</h1>

      <form onSubmit={handleSubmit}>
        <label>E-mail:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Senha:</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && <p className="error">{error}</p>}

        <button className="google-login" onClick={handleGoogleLogin}>
          Entrar com Google
        </button>

        <button type="submit">{isSignUpMode ? "Cadastrar" : "Entrar"}</button>
      </form>

      <p className="toggle" onClick={() => setIsSignUpMode(!isSignUpMode)}>
        {isSignUpMode ? "Já tem uma conta? Entrar" : "Não tem conta? Criar uma"}
      </p>
    </div>
  );
}

export default Login;
