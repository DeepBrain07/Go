// components/Popup.tsx
import React from "react";
import { Icon } from "@iconify/react/dist/iconify.js";

interface PopupProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Popup: React.FC<PopupProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-white rounded-lg max-h-[90vh] overflow-y-scroll overflow-x-hidden shadow-lg p-6 w-11/12 max-w-md relative">
        {/* Close Button */}
        <div className="sticky top-1 w-full">
        <button
          onClick={onClose}
          className="relative w-full left-[95%]  top-1  text-gray-500 hover:text-gray-800"
        >
            <Icon icon="iconoir:cancel" color="red" width={36} />
        </button>
        </div>
        {children}
      </div>
    </div>
  );
};

export default Popup;
