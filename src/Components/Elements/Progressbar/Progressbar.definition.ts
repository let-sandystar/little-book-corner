export const BarFillType = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
};

export interface IProgressbarProps {
  statusLabel?: string;
  progress?: number;
  statusText?: string;
  barFillType: keyof typeof BarFillType;
}
