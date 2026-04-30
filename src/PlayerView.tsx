import { useState } from "react";

const PlayerView = ({
  playersCount,
  selectedPlace,
  setIsGameStarted,
}: {
  playersCount: string | number;
  selectedPlace: string;
  setIsGameStarted: (value: boolean) => void;
}) => {
  const count = Number(playersCount);
  const totalViews = count * 2;

  const [spyPlayer] = useState<number>(
    () => Math.floor(Math.random() * count) + 1,
  );

  const [playerView, setPlayerView] = useState<number>(0);

  const handleNext = () => {
    setPlayerView((prev) => prev + 1);
  };

  if (playerView >= totalViews) {
    return (
      <div className="view-container">
        <h1 style={{ textAlign: "center" }}>Wszyscy znają swoje role!</h1>
        <p>Czas rozpocząć dyskusję.</p>
        <button
          onClick={() => {
            setIsGameStarted(false);
          }}
          className="add-place-btn"
        >
          Wróć
        </button>
      </div>
    );
  }

  const isPassingScreen = playerView % 2 === 0;
  const currentPlayer = Math.floor(playerView / 2) + 1;

  return (
    <div className="view-container">
      {isPassingScreen ? (
        <>
          <h2>Gracz {currentPlayer}</h2>
          <h1>Przekaż telefon dalej</h1>
          <button className="add-place-btn" onClick={handleNext}>
            Pokaż
          </button>
        </>
      ) : (
        <>
          <h2>Gracz {currentPlayer}</h2>

          <h1 className="role-text">
            {currentPlayer === spyPlayer ? "SZPIEG" : selectedPlace}
          </h1>

          <button className="add-place-btn" onClick={handleNext}>
            Ukryj i przekaż dalej
          </button>
        </>
      )}
    </div>
  );
};

export default PlayerView;
