import { useContext } from "react";
import WordsContext from "./contexts/wordsContext";

const Definition = () => {
  const wordContext = useContext(WordsContext);

  return (
    <>
      {wordContext.request === false ? (
        <div className="bold display-5 m-4">
          Write something and then press Enter
        </div>
      ) : wordContext.wordsQuery.isError ? (
        <div className="h2 m-4">{wordContext.wordsQuery.error.message}</div>
      ) : wordContext.wordsQuery.isFetching ||
        wordContext.wordsQuery.isLoading ? (
        <div className="bold display-5 m-4">loading</div>
      ) : (
        <div className="m-4">
          {console.log(wordContext.wordsQuery.data.data)}
          <h1>Word : {wordContext.wordsQuery.data.data[0].word}</h1>
          <h2 className="mx-4">
            phonetic : {wordContext.wordsQuery.data.data[0].phonetic}
          </h2>

          <div className="h2 m-4">Definitions : </div>
          <div className="m-4">
            {wordContext.wordsQuery.data.data.map((data) => {
              return data.meanings.map((meaning) => {
                return [
                  <h2 className="m-4">{meaning.partOfSpeech}</h2>,
                  meaning.definitions.map((definition, key) => {
                    return (
                      <div key={key} className="h5 mx-5 my-2">
                        {key + 1}_ {definition.definition}
                      </div>
                    );
                  }),
                ];
              });
            })}
          </div>
        </div>
      )}
    </>
  );
};

export default Definition;
