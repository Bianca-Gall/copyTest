import "./styles.css";

interface ButtonPrimaryProps {
  text: string;
}

const ButtonPrimary: React.FC<ButtonPrimaryProps> = ({ text }) => {
  return (
    <div>
      <div className="containerButtonPrimary">
        <button className="buttonPrymary">{text}</button>
      </div>
    </div>
  );
};

export default ButtonPrimary;
