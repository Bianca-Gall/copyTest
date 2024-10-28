import "./styles.css";

const Point = ({ content, style }) => {
  return (
    <div>
      <div style = {style} className="item-hints">
        <div className="hint" data-position="4">
          {/* is-hint */}
          <span className="hint-radius"></span>
          <span className="hint-dot"></span>
          <div className="hint-content ">
            <p>{content}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Point;
