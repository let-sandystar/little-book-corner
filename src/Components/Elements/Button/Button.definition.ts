export const HTMLButtonType = {
  submit: "submit",
  reset: "reset",
  button: "button",
};

export const ButtonType = {
  primary: "primary",
  secondary: "secondary",
  success: "success",
  danger: "danger",
  ghost: "ghost",
};

export const ButtonSize = {
  xsmall: "xsmall",
  small: "small",
  medium: "medium",
  large: "large",
};

export interface IButtonProps {
  onClick?: () => void;
  label: string;
  size?: keyof typeof ButtonSize;
  type?: keyof typeof HTMLButtonType;
  buttonType?: keyof typeof ButtonType;
  disabled?: boolean;
  id?: string;
  ariaLabel?: string;
}
