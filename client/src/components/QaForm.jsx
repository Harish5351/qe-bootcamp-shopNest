import { useState } from "react";

// Text form shared by "ask a question" and "answer a question".
// Test ids are built from `name` and an optional `idSuffix`, e.g. question-text, answer-text-3.
export default function QaForm({ name, idSuffix = "", label, placeholder, submitLabel, onSubmit }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!text.trim()) {
      setError(`Please enter your ${name}`);
      return;
    }
    setSubmitting(true);
    try {
      await onSubmit(text);
      setText("");
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form className="qa-form" onSubmit={handleSubmit} data-testid={`${name}-form${idSuffix}`}>
      <textarea
        data-testid={`${name}-text${idSuffix}`}
        aria-label={label}
        placeholder={placeholder}
        maxLength={1000}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {error && <p className="error" role="alert" data-testid={`${name}-error${idSuffix}`}>{error}</p>}
      <button type="submit" data-testid={`${name}-submit${idSuffix}`} disabled={submitting}>
        {submitLabel}
      </button>
    </form>
  );
}
