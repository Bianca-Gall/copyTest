import "./styles.css";

const Card = ({ icon, title, content }) => {
  return (
    <div className="card">
      <i className={icon + " icon"}></i>
      <h4 className="cardTitle">{title}</h4>
      <p className="cardText">{content}</p>
    </div>
  );
};

export default Card;
