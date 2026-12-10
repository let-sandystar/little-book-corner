export const CurrencySize = {
  small: "small",
  medium: "medium",
  large: "large",
};

export interface ICurrencyProps {
  amount: number;
  size?: keyof typeof CurrencySize;
}
