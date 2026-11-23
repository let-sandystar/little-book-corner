export interface IModalProps {
  title?: string;
  subTitle?: string;
  show: boolean;
  closeModalOnBackgroundClick?: boolean;
  closeCallback: () => void;
  children: React.ReactNode;
  footerArea?: React.ReactNode;
}
