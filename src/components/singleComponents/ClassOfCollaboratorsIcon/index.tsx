import "./syles.css";

type ClassOfCollaborators = "thirdClass" | "secondClass" | "firstClass";

interface ClassOfCollaboratorsProps {
  classType: ClassOfCollaborators;
}

const ClassOfCollaboratorsCard: React.FC<ClassOfCollaboratorsProps> = ({
  classType
}) => {
  const renderIcon = () => {
    switch (classType) {
      case "firstClass":
        return <i className="uil uil-desert" />;
      case "secondClass":
        return (
          <div style={{ transform: "rotate(90deg)" }}>
            <i className="uil uil-mountains" />
          </div>
        );
      case "thirdClass":
        return <i className="uil uil-sign-alt" />;
      default:
        return null;
    }
  };
  return (
    <div className={`classOfCollaborators ${classType}`}>
      <span>{renderIcon()}</span>
    </div>
  );
};

export default ClassOfCollaboratorsCard;
