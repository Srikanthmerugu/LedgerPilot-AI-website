import React from "react";

export default function Modal({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center">
      <div className="absolute inset-0 modal-backdrop" onClick={onClose} />
      <div className="relative z-10 w-[95vw] max-w-lg rounded-2xl bg-white p-6 shadow-xl modal-content">
        <button className="absolute right-3 top-3 text-ink/60 hover:text-ink" onClick={onClose} aria-label="Close">✕</button>
        {children}
      </div>
    </div>
  );
}
