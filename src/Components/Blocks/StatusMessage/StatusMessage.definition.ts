export const StatusMessageTheme = {
  primary: "primary",
  secondary: "secondary",
  danger: "danger",
  success: "success",
};

export interface IStatusMessageProps {
  title: string;
  text: string;
  theme?: keyof typeof StatusMessageTheme;
  buttonLabel: string;
  onClick: () => void;
  buttonVisibile?: boolean;
}
