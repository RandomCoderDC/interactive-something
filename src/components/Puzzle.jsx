import { useState, useEffect } from "react";
import "../styles/Puzzle.css";

function Puzzle({ imageUrl, onClose }) {
  const GRID_SIZE = 3;
  const TILE_COUNT = GRID_SIZE * GRID_SIZE;

  // Initial shuffled state
  const initialOrder = () => {
    const arr = Array.from({ length: TILE_COUNT }, (_, i) => i);
    // Shuffle multiple times
    for (let i = 0; i < 50; i++) {
      const a = Math.floor(Math.random() * TILE_COUNT);
      const b = Math.floor(Math.random() * TILE_COUNT);
      [arr[a], arr[b]] = [arr[b], arr[a]];
    }
    return arr;
  };

  const [tiles, setTiles] = useState(initialOrder());
  const [selected, setSelected] = useState([]);
  const [isWon, setIsWon] = useState(false);

  // Check if puzzle is solved
  useEffect(() => {
    const isSolved = tiles.every((tile, index) => tile === index);
    if (isSolved && tiles.some((t) => t !== -1)) {
      setIsWon(true);
    }
  }, [tiles]);

  const getTilePosition = (tileNumber) => {
    const row = Math.floor(tileNumber / GRID_SIZE);
    const col = tileNumber % GRID_SIZE;
    return { row, col };
  };

  const getTileBackgroundPosition = (tileNumber) => {
    const { row, col } = getTilePosition(tileNumber);
    // For 300% background size, use (index / (GRID_SIZE - 1)) not (index / GRID_SIZE)
    // This ensures perfect tile alignment without overlap
    const percentX = (col === 0 ? 0 : col === GRID_SIZE - 1 ? 100 : (col / (GRID_SIZE - 1)) * 100).toFixed(6);
    const percentY = (row === 0 ? 0 : row === GRID_SIZE - 1 ? 100 : (row / (GRID_SIZE - 1)) * 100).toFixed(6);
    return `${percentX}% ${percentY}%`;
  };

  const handleTileClick = (index) => {
    if (isWon) return;

    // If tile is already selected, deselect it
    if (selected.includes(index)) {
      setSelected(selected.filter((i) => i !== index));
      return;
    }

    // If we have 1 tile selected, swap immediately with this one
    if (selected.length === 1) {
      const newTiles = [...tiles];
      [newTiles[selected[0]], newTiles[index]] = [
        newTiles[index],
        newTiles[selected[0]],
      ];
      setTiles(newTiles);
      setSelected([]); // Clear selection after swap
      return;
    }

    // If no tiles selected yet, select this one
    setSelected([index]);
  };

  const handleReset = () => {
    setTiles(initialOrder());
    setSelected([]);
    setIsWon(false);
  };

  return (
    <div className="puzzle-container">
      <div className="puzzle-header">
        <h2>{isWon ? "Puzzle Complete!" : "Tile Puzzle Game"}</h2>
        <p className="puzzle-instructions">
          {isWon
            ? "Great job! You solved the puzzle!"
            : "Click 2 tiles to swap them. Arrange them in order to win!"}
        </p>
      </div>

      {isWon ? (
        <div className="puzzle-completed">
          <img src={imageUrl} alt="Completed Puzzle" className="completed-image" />
          <div className="puzzle-win-message">
            🎉 You Won! 🎉
          </div>
        </div>
      ) : (
        <div className="puzzle-grid">
          {tiles.map((tileNumber, index) => (
            <div
              key={index}
              className={`puzzle-tile ${selected.includes(index) ? "selected" : ""}`}
              onClick={() => handleTileClick(index)}
              style={{
                backgroundImage: `url(${imageUrl})`,
                backgroundPosition: getTileBackgroundPosition(tileNumber),
                backgroundSize: `${GRID_SIZE * 100}% ${GRID_SIZE * 100}%`,
                backgroundRepeat: "no-repeat",
              }}
            >
              <div className="tile-number">{tileNumber + 1}</div>
            </div>
          ))}
        </div>
      )}

      <div className="puzzle-button-group">
        <button className="puzzle-btn reset-btn" onClick={handleReset}>
          {isWon ? "Play Again" : "Reset Game"}
        </button>
        <button className="puzzle-btn close-btn" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default Puzzle;
