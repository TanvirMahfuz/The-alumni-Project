import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

// Thin wrapper over shadcn Dialog that keeps the old { isOpen, onClose } API.
// Radix handles Esc, focus trap, scroll lock and outside-click for us.
const Modal = ({ isOpen, onClose, title = "Dialog", children }) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="w-full max-w-[calc(100%-2rem)] sm:max-w-2xl min-h-48 max-h-[90vh] overflow-auto p-0 gap-0 rounded-2xl">
        <DialogTitle className="sr-only">{title}</DialogTitle>
        <DialogDescription className="sr-only">{title}</DialogDescription>
        {children}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
