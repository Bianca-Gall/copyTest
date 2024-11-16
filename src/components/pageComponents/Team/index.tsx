import "./styles.css";
import Debora from "../../../assets/team/Debora.png";
import Cassiano from "../../../assets/team/Cassiano.png";
import Bianca from "../../../assets/team/Bianca.png";

const Team = () => {
  return (
    <div className="team">
      <h1>Nosso Time</h1>

      <div className="teamMembers">
        <div>
          <img className="colaborator" src={Debora} alt="" />
          <div className="member">
            <h2>Débora Souza</h2>
            <h3>CTO</h3>
          </div>
        </div>
        <div>
          <img className="colaborator" src={Cassiano} alt="" />
          <div className="member">
            <h2>Cassiano Fontaine</h2>
            <h3>Diretor de Projetos</h3>
          </div>
        </div>
        <div>
          <img className="colaborator" src={Bianca} alt="" />
          <div className="member">
            <h2>Bianca Gall Freitas</h2>
            <h3>Diretora de Criativo</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
