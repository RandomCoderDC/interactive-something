import { useState } from "react";
import apologyItems from "../data/apologyItems";

function Accordion() {
  const [open, setOpen] = useState(false);

  return (
    <div className="accordion">

      <div
        className="accordion-header"
        onClick={() => setOpen(!open)}
      >
        <h2>Things I'm apologizing for</h2>

        <button className="toggle-btn">
          {open ? "−" : "+"}
        </button>
      </div>

      {open && (
        <div className="accordion-content">
          <ul>
            {apologyItems.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}

export default Accordion;