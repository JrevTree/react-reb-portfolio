import React from "react";
import TechStack from "./TechStack";
import Projects from "./Projects";
import Hackathons from "./Hackathons";

interface SoftwareDevModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const SoftwareDevModal: React.FC<SoftwareDevModalProps> = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 overflow-y-auto py-8"
            onClick={onClose}
        >
            <div
                className="relative bg-[#f1f5f9] rounded-2xl shadow-2xl w-full max-w-5xl mx-4 p-8 space-y-8"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="font-bold text-[32px] tracking-tight">SOFTWARE DEVELOPMENT EXPERIENCE</div>
                    <button
                        onClick={onClose}
                        style={{ backgroundColor: 'white' }}
                        className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 text-gray-600 hover:text-gray-900 hover:border-gray-400 transition-all text-[18px] leading-none shadow-sm"
                    >
                        ✕
                    </button>
                </div>

                <TechStack />
                <Projects />
                <Hackathons />
            </div>
        </div>
    );
};

export default SoftwareDevModal;
