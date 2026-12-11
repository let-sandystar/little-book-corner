import { SelectHTMLAttributes } from "react";

export interface ISelectFieldProps
  extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: readonly string[];
  placeholder?: string;
  error?: string;
}
