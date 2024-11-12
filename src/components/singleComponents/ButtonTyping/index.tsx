import "./styles.css";

const ButtonTyping = () => {
  return (
    <div>
      <button className="buttonTyping">
        <span className="actual-text">&nbsp;Registrar&nbsp;</span>
        <span aria-hidden="true" className="buttonTypingHoverText">
          &nbsp;Registrar&nbsp;
        </span>
      </button>
    </div>
  );
};

export default ButtonTyping;
