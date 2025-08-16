import { Route, Routes } from "react-router-dom";
import Definition from "./components/definitions";
import Navbar from "./components/navbar";
import WordsContext from "./components/contexts/wordsContext";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Synonym from "./components/synonyms";
import WordInput from "./components/wordInput";
import Antonyms from "./components/antonyms";
function App() {
  const [word, setWord] = useState("");

  const [request, setRequest] = useState(false);

  const wordsQuery = useQuery({
    queryKey: ["words"],
    queryFn: async () => {
      if (word !== "") {
        return await axios.get(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );
      }
    },
    retry: false,
    enabled: request,
  });

  return (
    <>
      <Navbar />
      <WordsContext.Provider
        value={{ word, setWord, wordsQuery, setRequest, request }}
      >
        <WordInput />
        <Routes>
          <Route path="definitions" element={<Definition />}></Route>
          <Route path="synonyms" element={<Synonym />}></Route>
          <Route path="antonyms" element={<Antonyms />}></Route>
        </Routes>
      </WordsContext.Provider>
    </>
  );
}

export default App;
