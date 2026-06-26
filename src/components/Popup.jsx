import { useEffect } from "react";
import SignatureComponent from "./SignatureComponent";
function Popup({ isOpen, onClose }) {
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
    <div className="popup-overlay" onClick={onClose}>
      <div
        className="popup-card"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="popup-heart">😊</div>

        <h2>Thank You!</h2>

        <p>
          Thank you for forgiving me.
          <br />
          <br />
          I know thoda cringe lga hoga yeh form (maybe) but still aur kuch smjh nhi aaya.
          I just wanted to say sorry in a unique way because issbar thoda zyada hogya. 
          I hope you liked it(took me 4-5 hrs). Game Zaroor kheliyo🎮 And iska QA mt krna.
        </p>

        <p>
          Okaieeeeeeeeee🙂‍↕️😁. Please make your signature here.
        </p>
        <SignatureComponent />
        <button
          className="popup-close"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default Popup;