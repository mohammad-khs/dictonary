import { useContext, useId } from "react";
import WordsContext from "./contexts/wordsContext";

const Antonyms = () => {
  const aId = useId();
  const bId = useId();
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
        <>
          {console.log(wordContext.wordsQuery.data.data)}
          <h1 className="m-3">
            Word : {wordContext.wordsQuery.data.data[0].word}
          </h1>
          <div className="h2 m-4">Synonyms : </div>
          <div className="m-4">
            {wordContext.wordsQuery.data.data.map((data) => {
              return data.meanings.map((meaning, key) => {
                if (meaning.synonyms.length === 0) {
                  return (
                    <>
                      <h2 className="mx-4 my-2" key={bId}>
                        {meaning.partOfSpeech}
                      </h2>
                      <div key={key} className="h5 mx-5 my-2">
                        no Antonyms
                      </div>
                    </>
                  );
                }
                return [
                  <h2 className="mx-4 my-2" key={aId}>
                    {meaning.partOfSpeech}
                  </h2>,
                  <div className="row">
                    {meaning.antonyms.map((antonym, key) => {
                      return (
                        <div key={key} className="h5 col-2 mx-5 my-2">
                          {key + 1}_ {antonym}
                        </div>
                      );
                    })}
                  </div>,
                ];
              });
            })}
          </div>
        </>
      )}
    </>
  );
};

export default Antonyms;
