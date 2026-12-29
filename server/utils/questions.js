export const MAX_QA_TEXT_LENGTH = 1000;

// Returns the trimmed text when valid, otherwise throws an Error with a user-facing message.
// `label` names the field in the message, e.g. "Question" or "Answer".
export function validateQaText(text, label) {
  if (typeof text !== "string" || !text.trim()) {
    throw new Error(`${label} text is required`);
  }
  const cleanText = text.trim();
  if (cleanText.length > MAX_QA_TEXT_LENGTH) {
    throw new Error(`${label} text must be at most ${MAX_QA_TEXT_LENGTH} characters`);
  }
  return cleanText;
}
