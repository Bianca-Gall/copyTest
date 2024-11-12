import "./styles.css";
import loginCactos from "../../assets/cactos/loginCactos.jpeg";
import ButtonTyping from "../../components/singleComponents/ButtonTyping";
import ButtonPrimary from "../../components/singleComponents/ButtonPrimary";

const Login = () => {
  return (
    <div className="login">
      <img src={loginCactos} alt="" className="loginCactosBackground" />
      <div className="loginBox">
        <div className="loginForm">
          <h1>Login</h1>
          <input type="text" placeholder="Email" />
          <input type="password" placeholder="Senha" />
          <ButtonPrimary text="Entrar" />
          <span>Não tem uma conta?</span>
          <ButtonTyping />
        </div>
      </div>
    </div>
  );
};

export default Login;
