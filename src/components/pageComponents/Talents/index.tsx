import "./styles.css";
import CardTalents from "../../singleComponents/CardTalents";

const Talents = () => {
  const collaborators = [
    { name: "Alice", position: "Open to work", classType: "firstClass" },
    { name: "Bob", position: "Contratado", classType: "secondClass" },
    { name: "Charlie", position: "Open to work", classType: "thirdClass" }
  ];

  return (
    <div className="talents">
      <h1>Talentos Cactos</h1>
      <div className="cardTalentsContainer">
        {collaborators.map((collaborator, index) => (
          <CardTalents
            key={index}
            name={collaborator.name}
            position={collaborator.position}
            classType={collaborator.classType}
          />
        ))}
      </div>
      <div className="cardTalentsCaption">
        <h2 className="cardTalentsCaptionTitle ">Legenda:</h2>
        <i className="uil uil-desert classOfCollaborators" />
        <div className="infoClassTalents">
          <h5 className="infoClassTalentsTitle">Explorando o deserto</h5>
          <p className="infoClassTalentsText">
            Programadores exploradores em fase inicial, caminhando em sua
            jornada com as primeiras tasks.
          </p>
        </div>
        <i
          className="uil uil-mountains classOfCollaborators"
          style={{ transform: "rotate(90deg)" }}
        />
        <div className="infoClassTalents">
          <h5 className="infoClassTalentsTitle">Primeiros espinhos</h5>
          <p className="infoClassTalentsText">
            Programadores que finalizaram seu primeiro projeto e mostraram que
            têm o que é preciso para superar desafios.
          </p>
        </div>
        <i className="uil uil-sign-alt classOfCollaborators" />
        <div className="infoClassTalents">
          <h5 className="infoClassTalentsTitle">Raízes profundas</h5>
          <p className="infoClassTalentsText">
            Programadores que atuaram em vários projetos, demonstrando robustez
            e a capacidade de se enraizar onde for necessário.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Talents;
