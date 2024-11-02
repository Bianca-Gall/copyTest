import "./styles.css";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: "text" | "email" | "phone";
  placeholder?: string;
  isError?: boolean;
}

const Input: React.FC<InputProps> = ({
  type = "text",
  placeholder = "",
  isError = false,
  ...props
}) => {
  return (
    <div>
      <input
        type={type}
        required
        placeholder={placeholder}
        {...props}
        className={isError ? "input-error" : "input"}
        {...props}
      />
    </div>
  );
};

export default Input;
