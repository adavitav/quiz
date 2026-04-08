import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
    const navigate = useNavigate();
    const [source, setSource] = useState<"api" | "local">("local");

    return (
        <div className="home">
            <h1>Quiz</h1>
            <p className="description">
                Test your knowledge with this fun and interactive quiz!
            </p>
            <div className="source-toggle">
                <button
                    className={`toggle-button ${source === "local" ? "active" : ""}`}
                    onClick={() => setSource("local")}
                >
                    Local Questions
                </button>
                <button
                    className={`toggle-button ${source === "api" ? "active" : ""}`}
                    onClick={() => setSource("api")}
                >
                    Random (API)
                </button>
            </div>
            <button className="start-button" onClick={() => navigate("/quiz", { state: { source } })}>
                Start Quiz
            </button>
        </div>
    );
}

export default Home;
