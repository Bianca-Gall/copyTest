import "./styles.css";
import desert from "../../assets/cactos/desert.jpeg";
import cactosSemFundo from "../../assets/cactos/cactosSemFundo.png";
import cactostechSemFundo from "../../assets/cactos/cactostechSemFundo.png";
import Lottie from "lottie-react";
import instagram from "../../assets/iconsAnimated/instagram.json";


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
      <div className="heroSocialMedia">
        <div className="heroBar"></div>
        <span
          className="tooltip"
          data-tooltip="Nos siga no Instagram @cactostech"
        >
          <Lottie
            animationData={instagram}
            loop={true}
            className="heroLottie"
          />
        </span>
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
