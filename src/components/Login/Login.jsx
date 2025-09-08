import { FaUser, FaLock } from "react-icons/fa";
import "./Login.scss";

function Login() {
  return (
    <div className="container_login">
      <form>
        <h1>Faça login</h1>
        <div>
          <input type="email" placeholder="E-mail" />
          <FaUser />
        </div>
        <div>
          <input type="password" placeholder="Senha" />
          <FaLock />
        </div>
        <div className="container_login__checkbox">
          <label>
            <input type="checkbox" />
            Lembre de mim
          </label>
        </div>


        <button>Entrar</button>

        <div className="container_login__signup">
          <p>Não tem uma conta? <a href="#">Registrar</a></p>
        </div>
      </form>
    </div>
  );
}

export default Login;
