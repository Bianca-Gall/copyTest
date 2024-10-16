import "./styles.css";
import desert from "../../assets/desert.jpeg";
const Hero = () => {
  return (
    <div className="hero">
      <img
        src={desert}
        alt="Deserto com cactos na lateral direita"
        className="heroImage"
      />
      <h1 className="heroTitle">CactosTech</h1>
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
