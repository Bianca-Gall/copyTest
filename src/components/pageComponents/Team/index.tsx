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
          <img src={Debora} alt="" />
          <div className="member">
            <h2>Débora Souza</h2>
            <h3>Fundadora</h3>
          </div>
        </div>
        <div>
          <img src={Cassiano} alt="" />
          <div className="member">
            <h2>Cassiano Fontaine</h2>
            <h3>Co-Fundador</h3>
          </div>
        </div>
        <div>
          <img src={Bianca} alt="" />
          <div className="member">
            <h2>Bianca Gall Freitas</h2>
            <h3>Co-Fundadora</h3>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Team;
