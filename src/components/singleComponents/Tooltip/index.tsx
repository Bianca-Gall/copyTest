import "./styles.css";

interface TooltipProps {
    textTooltip: string;
}

const Tooltip: React.FC<TooltipProps> = ({ textTooltip }) => {
  

  return (
    <div>
      <span
        className="tooltip"
        data-tooltip={textTooltip}
      >
       
      </span>
    </div>
  );
};

export default Tooltip;
