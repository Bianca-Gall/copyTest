import "./styles.css";
import CardTalents from "../../singleComponents/CardTalents";

const Talents = () => {
  const collaborators = [
    { name: "Alice", position: "Developer", classType: "firstClass" },
    { name: "Bob", position: "Designer", classType: "secondClass" },
    { name: "Charlie", position: "Manager", classType: "thirdClass" }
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
    </div>
  );
};

export default Talents;
