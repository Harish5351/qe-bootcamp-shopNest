import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getQuestions, submitQuestion, submitAnswer } from "../api/client.js";
import { getUser } from "../utils/session.js";
import { showToast } from "../utils/toast.js";
import QaForm from "./QaForm.jsx";

export default function QuestionsSection({ productId }) {
  const user = getUser();
  const [questions, setQuestions] = useState(null);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const data = await getQuestions(productId);
        if (active) setQuestions((prev) => prev ?? data.questions);
      } catch {
        if (active) setLoadError(true);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [productId]);

  // Responses can arrive out of order, so new items are merged into the current list
  // instead of replacing it with a possibly older copy from the server.
  const handleAsk = async (text) => {
    const result = await submitQuestion(productId, text);
    setQuestions((prev) => {
      if (!prev) return result.questions;
      if (prev.some((q) => q.id === result.question.id)) return prev;
      return [result.question, ...prev];
    });
    showToast("Question submitted!");
  };

  const handleAnswer = async (questionId, text) => {
    const result = await submitAnswer(productId, questionId, text);
    setQuestions((prev) =>
      prev && prev.map((q) => (q.id === questionId ? { ...q, answers: [result.answer, ...q.answers] } : q))
    );
    showToast("Answer submitted!");
  };

  return (
    <section className="questions" data-testid="questions-section">
      <h3>Questions &amp; Answers</h3>

      {user ? (
        <QaForm
          name="question"
          label="Your question"
          placeholder="Ask a question about this product"
          submitLabel="Submit question"
          onSubmit={handleAsk}
        />
      ) : (
        <p data-testid="question-login-prompt">
          <Link to="/login" data-testid="question-login-link">Log in</Link> to ask or answer a question.
        </p>
      )}

      {!questions && !loadError && <p data-testid="questions-loading">Loading questions...</p>}
      {loadError && !questions && <p className="error" data-testid="questions-error">Could not load questions</p>}
      {questions?.length === 0 && <p data-testid="questions-empty">No questions yet</p>}

      {questions?.length > 0 && (
        <ul className="question-list" data-testid="question-list">
          {questions.map((q) => (
            <li key={q.id} data-testid={`question-${q.id}`}>
              <p data-testid={`question-body-${q.id}`}><strong>{q.username}</strong> asked: {q.text}</p>
              {q.answers.length > 0 && (
                <ul className="answer-list" data-testid={`answer-list-${q.id}`}>
                  {q.answers.map((a) => (
                    <li key={a.id} data-testid={`answer-${a.id}`}>
                      <strong>{a.username}</strong> answered: {a.text}
                    </li>
                  ))}
                </ul>
              )}
              {user && (
                <QaForm
                  name="answer"
                  idSuffix={`-${q.id}`}
                  label={`Your answer to: ${q.text}`}
                  placeholder="Answer this question"
                  submitLabel="Submit answer"
                  onSubmit={(text) => handleAnswer(q.id, text)}
                />
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
