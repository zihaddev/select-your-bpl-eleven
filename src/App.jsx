import "./App.css";
import "./index.css";
import NavBar from "./components/NavBar/NavBar";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";

const fetchPlayers = async () => {
  const res = await fetch("/players.json");
  return res.json();
};
const playerspromise = fetchPlayers();
function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, stateAvailableBalance] = useState(60000000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);
  const removePlayer = (p) => {
    const filteredData = purchasedPlayers.filter(
      (ply) => ply.player_name !== p.player_name,
    );
    console.log(filteredData);
    setPurchasedPlayers(filteredData);
    stateAvailableBalance(
      availableBalance +
        parseInt(
          p.price
            .split("BDT")
            .join("")
            .split(",")
            .join("")
            .split("USD")
            .join(""),
        ),
    );
  };

  return (
    <>
      <NavBar availableBalance={availableBalance}></NavBar>

      <div className="max-w-[1200px] mx-auto flex justify-between items-center">
        <h1 className="font-bold text-2xl">
          {toggle === true
            ? "Available Players"
            : `Selected Players (${purchasedPlayers.length}/6)`}
        </h1>

        <div className="font-bold">
          <button
            onClick={() => setToggle(true)}
            className={`py-3 px-4 border-1 border-gray-400 rounded-l-2xl border-r-0 ${toggle === true ? "bg-[#E7FE29]" : ""}`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`py-3 px-4 border-1 border-gray-400 rounded-r-2xl border-l-0 ${toggle === false ? "bg-[#E7FE29]" : ""}`}
          >
            Selected<span>({purchasedPlayers.length})</span>
          </button>
        </div>
      </div>

      {toggle === true ? (
        <Suspense
          fallback={
            <span className="loading loading-spinner loading-xl"></span>
          }
        >
          <AvailablePlayers
            purchasedPlayers={purchasedPlayers}
            setPurchasedPlayers={setPurchasedPlayers}
            availableBalance={availableBalance}
            stateAvailableBalance={stateAvailableBalance}
            playerspromise={playerspromise}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          removePlayer={removePlayer}
          purchasedPlayers={purchasedPlayers}
        ></SelectedPlayers>
      )}

      <ToastContainer />
    </>
  );
}

export default App;
