
"use client";

import AdminModal from "./AdminModal";
import AdminButton from "./AdminButton";
import { FaExclamationTriangle } from "react-icons/fa";

export default function AdminConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Are you sure?",
  message = "This action cannot be undone.",
  confirmText = "Confirm",
  cancelText = "Cancel",
  loading = false,
  variant = "danger",
}) {
  const handleConfirm = () => {
    if (!loading) {
      onConfirm();
    }
  };

  return (
    <AdminModal
      isOpen={isOpen}
      onClose={loading ? () => {} : onClose}
      title={title}
      size="sm"
    >
      <div className="space-y-5">

        {/* Warning icon and message */}
        <div className="flex items-start gap-3">

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
            <FaExclamationTriangle />
          </div>

          <p className="pt-1 text-sm leading-relaxed text-gray-300">
            {message}
          </p>

        </div>

        {/* Action buttons */}
        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

          <AdminButton
            variant="secondary"
            onClick={onClose}
            disabled={loading}
            className="w-full sm:w-auto"
          >
            {cancelText}
          </AdminButton>

          <AdminButton
            variant={variant}
            onClick={handleConfirm}
            loading={loading}
            className="w-full sm:w-auto"
          >
            {confirmText}
          </AdminButton>

        </div>

      </div>
    </AdminModal>
  );
}
