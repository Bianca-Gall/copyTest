import "./styles.css";
// import circuit from "../../../assets/cactos/circuit.png";

const About = () => {
  return (
    <div className="about">
      {/* <img
          src={circuit}
          alt="Deserto com cactos na lateral direita"
          className="aboutImage"
        /> */}

      <div>
        <h1>Sobre a CactosTech</h1>
        <div className="aboutFirstLine">
          <div className="aboutFirstText">
            <p className="aboutText">
              Na CactosTech, somos especializados em criar soluções de software
              inovadoras, projetadas para prosperar em qualquer ambiente. Assim
              como o cacto, que floresce em condições adversas, nossa empresa é
              construída sobre os pilares da resiliência e adaptação. Nosso foco
              é desenvolver tecnologias robustas, eficientes e centradas no
              usuário, que capacitam empresas a superar desafios e crescer.
              <br /> <br />
            </p>
          </div>
          <div className="aboutFirstImg">
            {/* <img src={circuit} alt=""  className="aboutImage"/> */}
          </div>
        </div>
        <div className="aboutSecondLine">
          <div className="aboutSecondImg">
            {/* <img src={circuit} alt="" /> */}
          </div>
          <div className="aboutSecondText">
            <p className="aboutText">
              Com um time formado por especialistas altamente qualificados, a
              CactosTech também valoriza o crescimento de novos talentos,
              criando um ambiente propício para que eles se desenvolvam. Nossos
              profissionais combinam experiência e inovação, garantindo soluções
              tecnológicas personalizadas que atendem às necessidades exclusivas
              de cada cliente. Seja no desenvolvimento de aplicações web,
              aplicativos móveis, sistemas corporativos ou qualquer outra
              solução em software, priorizamos a qualidade, a criatividade e os
              resultados. <br /> <br />
            </p>
          </div>
        </div>
        <div className="aboutThirdLine">
          <div className="aboutThirdText">
            <p className="aboutText">
              Nossa missão é simples: ajudar as empresas a prosperar em um
              cenário digital em constante mudança, oferecendo soluções que
              resistem ao tempo. Além disso, nos orgulhamos de apoiar novos
              talentos, ajudando iniciantes a se inserirem no mercado de
              trabalho e a desenvolverem suas habilidades em um ambiente
              colaborativo e inovador. Acreditamos que o futuro da tecnologia
              também depende de dar espaço para o crescimento dos profissionais
              que estão começando suas jornadas.
            </p>
          </div>
          <div className="aboutThirdImg">
            {/* <img src={circuit} alt="" /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
