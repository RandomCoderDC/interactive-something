import { useRef, useState } from "react";
import SignatureCanvas from "react-signature-canvas";
import "../styles/SignatureComponent.css";

function SignaturePad() {
  const sigRef = useRef();
  const [isAccepted, setIsAccepted] = useState(false);

  // Responsive canvas size
  const getCanvasSize = () => {
    if (typeof window !== "undefined") {
      const width = window.innerWidth > 600 ? 400 : Math.min(window.innerWidth - 60, 350);
      const height = 180;
      return { width, height };
    }
    return { width: 400, height: 180 };
  };

  const canvasSize = getCanvasSize();

  const clear = () => {
    if (sigRef.current) {
      sigRef.current.clear();
    }
  };

  const save = () => {
      setIsAccepted(true);
  };

  if (isAccepted) {
    return (
      <div className="signature-container">
        <div className="signature-message">
          Yeh accept button chlta nhi h. Aise hi Daala h bs🥲
        </div>
        <button className="signature-btn reset-btn" onClick={() => setIsAccepted(false)}>
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="signature-container">
      <SignatureCanvas
        ref={sigRef}
        penColor="black"
        canvasProps={{
          width: canvasSize.width,
          height: canvasSize.height,
          className: "signature-canvas"
        }}
      />

      <div className="signature-button-group">
        <button className="signature-btn clear-btn" onClick={clear}>
          Clear ✏️
        </button>
        <button className="signature-btn accept-btn" onClick={save}>
          Accept ✓
        </button>
      </div>
    </div>
  );
}

export default SignaturePad;