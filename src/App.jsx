import { useState, useRef } from "react";
import "./styles/App.css";
import ApologyCard from "./components/ApologyCard";
import EscapeButton from "./components/EscapeButton";

function App() {
  const [message, setMessage] = useState(
    "Have said a lot of unnecessary things in last few days"
  );

  const yesButtonRef = useRef(null);

  return (
    <div className="app">
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <span className="floating-emoji emoji1">🥺</span>
      <span className="floating-emoji emoji2">✨</span>
      <span className="floating-emoji emoji3">🌸</span>
      <span className="floating-emoji emoji4">🫶</span>
      <span className="floating-emoji emoji5">☁️</span>
      <span className="floating-emoji emoji6">⭐</span>
      <span className="floating-emoji emoji7">🫶</span>
      <span className="floating-emoji emoji8">🕊️</span>
      <span className="floating-emoji emoji9">🌸</span>
      <ApologyCard
        yesButtonRef={yesButtonRef}
        message={message}
      />

      <EscapeButton
        onMessageChange={setMessage}
        yesButtonRef={yesButtonRef}
      />
    </div>
  );
}

export default App;