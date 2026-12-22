import "./App.css";
import Searchform from "./components/Searchform";
import Button from "./components/Button";
import { useState } from "react";

function App() {
  const [input, setInput] = useState("");

  return (
    <>
      <main className="flex justify-center items-center min-h-screen">
        <h1 className="font-bold text-xl">Tune Age</h1>
        <Searchform inputValue={input} onInputChange={setInput} />
        <Button name="検索" />
      </main>
    </>
  );
}

export default App;
