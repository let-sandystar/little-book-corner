import type { IInputFieldProps } from "./InputField.definition";
import styles from "./InputField.module.css";

const InputField = ({
  label,
  placeholder,
  value,
  name,
  id,
  error,
  disabled = false,
  onChange,
}: IInputFieldProps) => {
  return (
    <div className={`${styles.Wrapper} ${error ? `${styles.Error}` : ""}`}>
      <label htmlFor={id} className={`${styles.Label}`}>
        {label}
      </label>
      <input
        id={id}
        name={name}
        className={styles.Input}
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        disabled={disabled}
      />

      {error && (
        <p id={`${id}-error`} className={`${styles.Text}`}>
          {error}
        </p>
      )}
    </div>
  );
};

export default InputField;
