import "./styles.css";
import desert from "../../assets/desert.jpeg";
import cactosSemFundo from "../../assets/cactosSemFundo.png";
import cactostechSemFundo from "../../assets/cactostechSemFundo.png";
const Hero = () => {
  return (
    <div className="hero">
      <img
        src={desert}
        alt="Deserto com cactos na lateral direita"
        className="heroImage"
      />
      <div className="heroLogoContainer">
        <img
          src={cactosSemFundo}
          alt="Logomarca CactosTech"
          className="heroLogoCactos"
        />
        <img
          src={cactostechSemFundo}
          alt="Logomarca CactosTech"
          className="heroLogoCactosTech"
        />
      </div>
      <p className="heroText">
        Transformamos desafios <br />
        em oportunidade <br />
        criando soluções <br />
        que florescem <br />
        em qualquer ambiente.
      </p>
    </div>
  );
};

export default Hero;
