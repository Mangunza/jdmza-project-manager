import type { ReactNode } from "react";

interface ModalProps {
  children: ReactNode;
  open?: boolean;
  onClose?: () => void;
}

export default function Modal({
  children,
  open = true,
  onClose,
}: ModalProps) {
  if (!open) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div onClick={(event) => event.stopPropagation()}>
        {children}
      </div>
    </div>
  );
}