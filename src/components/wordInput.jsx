import { useContext } from "react";
import WordsContext from "./contexts/wordsContext";
const WordInput = () => {
  const wordContext = useContext(WordsContext);
  return (
    <>
      <input
        className="m-3"
        type="text"
        onChange={(e) => wordContext.setWord(e.target.value)}
        onKeyDown={(e) =>
          e.key === "Enter"
            ? (wordContext.setRequest(true), wordContext.wordsQuery.refetch())
            : null
        }
        name="search"
        id="search"
        value={wordContext.word}
      />
    </>
  );
};

export default WordInput;
