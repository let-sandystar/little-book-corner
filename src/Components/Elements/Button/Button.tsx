import type { IButtonProps } from "./Button.definition";
import styles from "./button.module.css";

const Button = ({
  onClick,
  label,
  size = "medium",
  type = "button",
  buttonType = "primary",
  disabled = false,
  id,
  ariaLabel,
}: IButtonProps) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      id={id}
      aria-label={ariaLabel}
      className={`
        ${styles.Button}
        ${styles[size]}
        ${styles[buttonType]}
      `}
    >
      {label}
    </button>
  );
};

export default Button;
