import { FaUser, FaLock } from "react-icons/fa";
import "./Login.scss";

import { useState } from "react";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
  }

  return (
    <main>
      <section className="container_login">
        <form onSubmit={handleSubmit}>
          <h1>Faça login</h1>
          <div className="container_login__input_field">
            <input
              type="email"
              placeholder="E-mail"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <FaUser className="icon"/>
          </div>
          <div className="container_login__input_field">
            <input
              type="password"
              placeholder="Senha"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <FaLock className="icon"/>
          </div>
          <div className="container_login__more_options">
            <label>
              <input type="checkbox" />
              Lembre de mim
            </label>
            <a href="#">Esqueceu a senha?</a>
          </div>
          <button>Entrar</button>
          <div className="container_login__signup">
            <p>
              Não tem uma conta? <a href="#">Registrar</a>
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}

export default Login;
