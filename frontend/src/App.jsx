import { useState, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import "./App.css";

const API_BASE_URL = (
    import.meta.env.VITE_API_BASE_URL ||
    "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const MAX_QUESTION_LENGTH = 1000;
const REQUEST_TIMEOUT = 120000;

function getApiErrorMessage(status) {
    switch (status) {
        case 400:
            return "Invalid request. Please check your question.";

        case 401:
            return "Authentication failed. Please contact the administrator.";

        case 403:
            return "Access denied.";

        case 422:
            return "Invalid question format. Please check your input.";

        case 429:
            return "Too many requests. Please wait and try again.";

        case 500:
            return "A server error occurred. Please try again later.";

        case 503:
            return "The service is temporarily unavailable. Please try again later.";

        default:
            return "Something went wrong. Please try again.";
    }
}

function App() {
    const [message, setMessage] = useState("Loading...");
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [history, setHistory] = useState([]);

    useEffect(() => {
        fetch(`${API_BASE_URL}/`)
            .then(response => {
                if (!response.ok) {
                    throw new Error("Request failed");
                }
                return response.json();
            })
            .then(data => setMessage(data.message))
            .catch(error => {
                console.log(error);
                setMessage("Unable to connect to backend");
            });
    }, []);

    
    async function handleAskQuestion() {

    if (loading) {
        return;
    }

    const trimmedQuestion = question.trim();

    if (trimmedQuestion === "") {
        setError("Please enter a question.");
        return;
    }

    if (question.length > MAX_QUESTION_LENGTH) {
        setError(
            `Question must not exceed ${MAX_QUESTION_LENGTH} characters.`
        );
        return;
    }

    setLoading(true);
    setAnswer("");
    setError(""); 

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
        controller.abort();
    }, REQUEST_TIMEOUT);

    try {
        
        const response = await fetch(`${API_BASE_URL}/ask`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    question: trimmedQuestion
                }),
                signal: controller.signal
            }
        );

    if (!response.ok) {
        setError(getApiErrorMessage(response.status));
        return;
    }

    let data;

    try {
        data = await response.json();
    } catch (error) {
        if (error.name !== "SyntaxError") {
            throw error;
        }

        setError(
            "The server returned an invalid response. Please try again."
        );
        return;
    }
    setAnswer(data.answer);
    
    const newConversation = {
        question: trimmedQuestion,
        answer: data.answer
    };

    setHistory((prevHistory) => [
        ...prevHistory,
        newConversation
    ]);

        } catch (error) {
        console.log(error);

        if (error.name === "AbortError") {
            setError(
                "The request took too long. Please try again."
            );
        } else {
            setError(
                "Unable to complete the request. Please check your connection and try again."
            );
        }

    } finally {
        clearTimeout(timeoutId);
        setLoading(false);
    }
}

function handleClearHistory() {
    const confirmed = window.confirm(
        "Are you sure you want to clear all conversation history?"
    );

    if (confirmed) {
        setHistory([]);
    }
}

return (
    <div className="app-container">

        <header className="app-header">
            <h1>AI Study Assistant</h1>
            <p>Your personal AI learning companion</p>
        </header>

        <main className="main-card">

            <div className="connection-status">
                {message}
            </div>

            <section className="question-section">

                <h2>Ask a Question</h2>

                <p className="section-description">
                    Explore any topic and learn with AI.
                </p>

                <label htmlFor="question">Your question</label>

                <textarea
                    id="question"
                    className="question-input"
                    placeholder="Enter your question here..."
                    value={question}
                    onChange={(event) => setQuestion(event.target.value)}
                    rows={4}
                    disabled={loading}
                    aria-describedby="question-counter"
                />

                <p
                    id="question-counter"
                    className={`character-counter ${
                        question.length > MAX_QUESTION_LENGTH
                            ? "character-limit-exceeded"
                            : question.length >= MAX_QUESTION_LENGTH * 0.9
                                ? "character-limit-warning"
                                : ""
                    }`}
                >
                    {question.length} / {MAX_QUESTION_LENGTH} characters
                </p>

                <button
                    className="ask-button"
                    onClick={handleAskQuestion}
                    disabled={loading}
                >
                    {loading ? "Generating..." : "Generate AI Answer"}
                </button>

            </section>

            {error && (
                <p className="error-message" role="alert">
                    {error}
                </p>
            )}

            <section className="answer-section">

                <h2>AI Answer</h2>

                <div className="answer-box" aria-live="polite">
                    {loading ? (
                        <div className="loading-container">
                            <div
                                className="loading-spinner"
                                aria-hidden="true"
                            ></div>

                            <p className="loading-message">
                                Generating answer... Please wait.
                            </p>
                        </div>
                    ) : answer ? (
                        <div className="answer-text">
                            <ReactMarkdown>
                                {answer}
                            </ReactMarkdown>
                        </div>
                    ) : (
                        <p className="placeholder-text">
                            Your AI-generated answer will appear here.
                        </p>
                    )}
                </div>

            </section>

            <section className="history-section">

    <div className="history-header">

    <h2>Conversation History</h2>

    <button
        type="button"
        className="clear-history-button"
        onClick={handleClearHistory}
        disabled={history.length === 0 || loading}
    >
        Clear History
    </button>

</div>

    <p className="history-count">
        Total Conversations: {history.length}
    </p>

    {history.length === 0 ? (
        <p className="placeholder-text">
            No conversation history yet.
        </p>
    ) : (
        history.map((item, index) => (
            <div className="history-card" key={index}>

                <h3>Conversation {index + 1}</h3>

                <p className="history-question">
                    <strong>Question:</strong> {item.question}
                </p>

                <div className="history-answer">
                    <h4>AI Answer</h4>

                    <ReactMarkdown>
                        {item.answer}
                    </ReactMarkdown>
                </div>

            </div>
        ))
    )}

</section>

        </main>

        <footer className="app-footer">
            Powered by Gemini AI · React + FastAPI
        </footer>

    </div>
);
}

export default App;
