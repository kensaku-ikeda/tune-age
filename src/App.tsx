import "./App.css";
import Searchform from "./components/Searchform";
import Button from "./components/Button";
import { useState } from "react";
import Songresult from "./components/Songresult";

function App() {
  const [input, setInput] = useState("");
  const [track, setTrack] = useState([]);

  async function handleClick() {
    const response = await fetch(
      `https://itunes.apple.com/search?term=${encodeURIComponent(input)}&media=music`,
    );

    const trackData = await response.json();
    console.log(trackData);
    setTrack(trackData.results);
  }

  return (
    <>
      <main className="flex justify-center items-center min-h-screen">
        <h1 className="font-bold text-xl">Tune Age</h1>
        <Searchform inputValue={input} onInputChange={setInput} />
        <Button name="検索" onClick={handleClick} />
        <Songresult songArray={track} />
      </main>
    </>
  );
}

export default App;
