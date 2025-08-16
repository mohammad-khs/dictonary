import { useContext } from "react";
import WordsContext from "./contexts/wordsContext";
const Synonym = () => {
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
                      <h2 className="mx-4 my-2" key={key}>
                        {meaning.partOfSpeech}
                      </h2>
                      <div className="h5 mx-5 my-2">
                        no synonym
                      </div>
                    </>
                  );
                }
                return [
                  <h2 className="mx-4 my-2" key={key}>
                    {meaning.partOfSpeech}
                  </h2>,
                  <div className="row">
                    {
                      meaning.synonyms.map((synonym, key) => {
                        return (
                          <div key={key} className="h5 col-8 col-md-3 mx-3 my-2">
                            {key + 1}_ {synonym}
                          </div>
                        );
                      })
                    }
                  </div>
                ];
              });
            })}
          </div>
        </>
      )}
    </>
  );
};

export default Synonym;
