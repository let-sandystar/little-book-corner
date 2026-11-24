import { InputHTMLAttributes } from "react";

export interface IInputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}
