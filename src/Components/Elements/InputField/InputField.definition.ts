import { InputHTMLAttributes } from "react";

export const inputType = {
  text: "text",
  number: "number",
  search: "search",
  file: "file",
  date: "date",
};

export interface IInputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  type: keyof typeof inputType;
}
