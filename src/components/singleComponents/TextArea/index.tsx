import "./styles.css";

interface TextAreaProps extends React.HTMLAttributes<HTMLTextAreaElement> {
  placeholder?: string;
  isError?: boolean;
}
const TextArea: React.FC<TextAreaProps> = ({
  placeholder = "",
  isError = false,
  ...props
}) => {
  return (
    <div>
      <textarea
        required
         rows={5}
        placeholder={placeholder}
        {...props}
        className={isError ? "input-error" : "input"}
      />
    </div>
  );
}

export default TextArea;
