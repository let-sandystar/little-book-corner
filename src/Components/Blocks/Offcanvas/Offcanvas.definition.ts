export interface IOffcanvasProps {
  title?: string;
  show: boolean;
  closeCallback: () => void;
  children: React.ReactNode;
}
