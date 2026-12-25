import "./App.css";
import Searchform from "./components/Searchform";
import Button from "./components/Button";
import { useState } from "react";
import Songresult from "./components/Songresult";
import BirthYearAge from "./components/BirthYearAge";

function App() {
  const [input, setInput] = useState("");
  const [track, setTrack] = useState([]);
  const [error, setError] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [birthYear, setBirthYear] = useState("");
  const [historyAges, setHistoryAges] = useState("");

  async function handleClick() {
    try {
      setError("");
      setIsSearching(true);
      const response = await fetch(
        `https://itunes.apple.com/search?term=${encodeURIComponent(input)}&country=JP&media=music`,
      );
      if (response.ok === true) {
        const trackData = await response.json();
        setTrack(trackData.results);
      } else {
        throw new Error("サーバーエラーが発生しました");
      }
    } catch (error) {
      console.log(error);
      setError("エラーが発生しました");
    } finally {
      setIsSearching(false);
    }
  }

  return (
    <>
      <main className="flex flex-col justify-center items-center min-h-screen">
        <h1 className="font-bold text-xl">Tune Age</h1>
        <BirthYearAge
          birthYear={birthYear}
          onBirthYearChange={setBirthYear}
          historyAge={historyAges}
          onHistoryAgeChange={setHistoryAges}
        />
        <p className="text-red-500">{error}</p>
        <Searchform inputValue={input} onInputChange={setInput} />
        <Button name="検索" onClick={handleClick} disabled={isSearching} />
        <Songresult songArray={track} />
      </main>
    </>
  );
}

export default App;
