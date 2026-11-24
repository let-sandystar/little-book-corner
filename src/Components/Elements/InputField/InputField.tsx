import type { IInputFieldProps } from "./InputField.definition";
import styles from "./InputField.module.css";

const InputField = ({
  label,
  error,
  type = "text",
  id,
  ...inputProps
}: IInputFieldProps) => {
  return (
    <div className={`${styles.Wrapper} ${error ? `${styles.Error}` : ""}`}>
      <label htmlFor={id} className={`${styles.Label}`}>
        {label}
      </label>
      <input
        type={type}
        id={id}
        className={styles.Input}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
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
