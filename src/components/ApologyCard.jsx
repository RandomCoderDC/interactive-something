import { useState } from "react";
import Accordion from "./Accordion";
import GlowButton from "./GlowButton";
import Popup from "./Popup";
import PuzzlePopup from "./PuzzlePopup";
import gameImage from "../assets/Game.jpeg";

function ApologyCard({ yesButtonRef, message }) {
  const [showPopup, setShowPopup] = useState(false);
  const [showPuzzle, setShowPuzzle] = useState(false);
  
  const puzzleImageUrl = gameImage;

  return (
    <>
      <div className="card">
        <div className="apology-emoji">🥲</div>
        <h1>I'm Really Sorry Vanshika</h1>

        <p className="subtitle">{message}</p>

        <Accordion />
        <p className="subtitle">{"Will you accept my apology?"}</p>
        <p className="subtitle">{"Also you can play this special(but very short) game for you?"}</p>
                  <button
            className="glow-btn puzzle-game-btn"
            onClick={() => setShowPuzzle(true)}
          >
            Play Game 🎮
          </button>
        <div className="button-group">
          <GlowButton
            ref={yesButtonRef}
            text="Yes 😊"
            type="yes"
            onClick={() => setShowPopup(true)}
          />
        </div>
      </div>
      <Popup isOpen={showPopup} onClose={() => setShowPopup(false)} />
      <PuzzlePopup
        isOpen={showPuzzle}
        onClose={() => setShowPuzzle(false)}
        imageUrl={puzzleImageUrl}
      />
    </>
  );
}

export default ApologyCard;
