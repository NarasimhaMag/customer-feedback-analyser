import { useState } from "react";
import axios from "axios";
import Header from "./components/Header";
import ReviewInput from "./components/ReviewInput";
import ResultTable from "./components/ResultTable";
import "./App.css";

function App() {

  const [reviews, setReviews] = useState("");
  const [results, setResults] = useState([]);
  const [history, setHistory] = useState([]);

  const analyse = async () => {

    const reviewList = reviews
      .split("\n")
      .filter((r) => r.trim() !== "");

    const output = [];

    for (let review of reviewList) {

      const res = await axios.post(
        "http://localhost:8000/analyse",
        {
          text: review
        }
      );

      output.push({
        review,
        ...res.data
      });
    }

    setResults(output);
  };

  const saveReport = async () => {

    await axios.post(
      "http://localhost:8000/save",
      results
    );

    alert("Saved Successfully");
  };

  const loadHistory = async () => {

    const res = await axios.get(
      "http://localhost:8000/history"
    );

    setHistory(res.data);
  };

  return (
    <div className="container">

      <Header />

      <ReviewInput
        reviews={reviews}
        setReviews={setReviews}
      />

      <div className="button-group">

        <button
          className="analyse-btn"
          onClick={analyse}
        >
          Analyse
        </button>

        <button
          className="save-btn"
          onClick={saveReport}
        >
          Save Report
        </button>

        <button
          className="history-btn"
          onClick={loadHistory}
        >
          Load History
        </button>

      </div>

      {results.length > 0 && (
        <>
          <h2>Results</h2>
          <ResultTable data={results}/>
        </>
      )}

      {history.length > 0 && (
        <>
          <h2>History</h2>
          <ResultTable data={history}/>
        </>
      )}

    </div>
  );
}

export default App;