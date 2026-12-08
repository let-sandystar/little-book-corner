export const PillColor = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  danger: "danger",
} as const;

export interface IPillProps {
  label: string;
  color?: keyof typeof PillColor;
}
