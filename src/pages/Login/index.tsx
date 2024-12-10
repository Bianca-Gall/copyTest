import "./styles.css";
import { useNavigate } from "react-router-dom";
import loginCactos from "../../assets/cactos/loginCactos.jpeg";
import ButtonTyping from "../../components/singleComponents/ButtonTyping";
import ButtonPrimary from "../../components/singleComponents/ButtonPrimary";
import ButtonReturn from "../../components/singleComponents/ButtonReturn";

const Login = () => {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate("/");
  };
  return (
    <div className="login">
      <img src={loginCactos} alt="" className="loginCactosBackground" />
      <div className="buttonReturnLogin">
        <ButtonReturn onClick={handleHomeClick} />
      </div>
      <div className="loginBox">
        <div className="loginForm">
          <h1 className="loginTitle">Login</h1>
          <input type="text" placeholder="Email" />
          <input type="password" placeholder="Senha" />
          <ButtonPrimary text="Entrar" />
          <span className="noAccountLogin">Não tem uma conta?</span>
          <ButtonTyping />
        </div>
      </div>
    </div>
  );
};

export default Login;
