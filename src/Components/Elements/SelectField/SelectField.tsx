import type { ISelectFieldProps } from "./SelectField.definition";
import styles from "./SelectField.module.css";

const SelectField = ({
  label,
  options,
  placeholder,
  error,
  id,
  ...selectProps
}: ISelectFieldProps) => {
  return (
    <div className={`${styles.Wrapper} ${error ? styles.Error : ""}`}>
      <label htmlFor={id} className={styles.Label}>
        {label}
      </label>
      <select
        id={id}
        className={styles.Select}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        {...selectProps}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>

      {error && (
        <p id={`${id}-error`} className={styles.Text}>
          {error}
        </p>
      )}
    </div>
  );
};

export default SelectField;
