import { useState } from "react";
import "./App.css";
import PlaceItem from "./PlaceItem";
import PlayerView from "./PlayerView";

function App() {
  const [inputPlaceValue, setInputPlaceValue] = useState<string>("");
  const [playersCount, setPlayersCount] = useState<string | number>("");
  const [places, setPlaces] = useState<string[]>([]);
  const [isGameStarted, setIsGameStarted] = useState(false);

  const [selectedPlace, setSelectedPlace] = useState<string>("");

  const placeInputHandler = (e: any) => {
    setInputPlaceValue(e.target.value);
  };
  const playersCountInputHandler = (e: any) => {
    setPlayersCount(Number(e.target.value));
  };

  const addPlaceButtonHandler = () => {
    if (inputPlaceValue !== "") {
      setPlaces([...places, inputPlaceValue]);
      setInputPlaceValue("");
    }
  };

  const startGameButtonHandler = () => {
    setIsGameStarted(true);
    const randomIndex = Math.floor(Math.random() * places.length);
    setSelectedPlace(places[randomIndex]);
  };

  return (
    <div className="App">
      <h1 className="main-header-text">SZPIEG</h1>
      {!isGameStarted ? (
        <>
          <div
            style={{
              marginBottom: 10,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {places.map((e: string, index: number) => {
              return <PlaceItem key={index} name={e} />;
            })}
          </div>
          <input
            type="text"
            placeholder="Nowe miejsce..."
            className="input-place"
            value={inputPlaceValue}
            onChange={placeInputHandler}
          />
          <button className="add-place-btn" onClick={addPlaceButtonHandler}>
            Dodaj miejsce
          </button>
          <input
            type="number"
            placeholder="Liczba graczy..."
            className="input-place"
            value={playersCount}
            onChange={playersCountInputHandler}
          />
          <button
            className="start-btn"
            onClick={startGameButtonHandler}
            disabled={!playersCount && !places}
          >
            Rozpocznij grę
          </button>
        </>
      ) : (
        <PlayerView
          playersCount={playersCount}
          selectedPlace={selectedPlace}
          setIsGameStarted={setIsGameStarted}
        />
      )}
    </div>
  );
}

export default App;
