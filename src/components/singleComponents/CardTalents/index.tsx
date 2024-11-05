import "./styles.css";
import teste from "../../../assets/teste.png";
import ClassOfCollaboratorsIcon from "../ClassOfCollaboratorsIcon";

interface CardTalentsProps {
    nome: string;
    position: string;
    classType: "firstClass" | "secondClass" | "thirdClass";
}
const CardTalents: React.FC<CardTalentsProps> = ({ name, position, classType }) => {
    

  return (
    <div className="cardTalents">
      <img className="cardTalentsImg" src={teste} alt="" />
      <div className="cardTalentsInfo">
        <ClassOfCollaboratorsIcon classType={classType} />
        <h3 className="cardTalentsName">{name}</h3>
        <h6 className="cardTalentsPosition">{position}</h6>
      </div>

      <div className="cardTalentsClass"></div>
    </div>
  );
};

export default CardTalents;
