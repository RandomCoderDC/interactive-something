import { useEffect } from "react";
import Puzzle from "./Puzzle";
import "../styles/PuzzlePopup.css";

function PuzzlePopup({ isOpen, onClose, imageUrl }) {
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="puzzle-popup-overlay" onClick={onClose}>
      <div
        className="puzzle-popup-card"
        onClick={(e) => e.stopPropagation()}
      >
        <Puzzle
          imageUrl={imageUrl}
          onClose={onClose}
        />
      </div>
    </div>
  );
}

export default PuzzlePopup;
