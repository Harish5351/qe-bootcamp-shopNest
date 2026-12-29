// Questions and their nested answers are both stored most recent first.
const questionsByProduct = new Map();
let nextQuestionId = 1;
let nextAnswerId = 1;

export function getQuestions(productId) {
  return questionsByProduct.get(Number(productId)) || [];
}

export function getQuestion(productId, questionId) {
  return getQuestions(productId).find((q) => q.id === Number(questionId));
}

export function addQuestion(productId, user, text) {
  const key = Number(productId);
  const question = {
    id: nextQuestionId++,
    productId: key,
    userId: user.id,
    username: user.username,
    text,
    createdAt: new Date().toISOString(),
    answers: []
  };
  questionsByProduct.set(key, [question, ...getQuestions(key)]);
  return question;
}

export function addAnswer(question, user, text) {
  const answer = {
    id: nextAnswerId++,
    userId: user.id,
    username: user.username,
    text,
    createdAt: new Date().toISOString()
  };
  question.answers.unshift(answer);
  return answer;
}

export function clearQuestions() {
  questionsByProduct.clear();
  nextQuestionId = 1;
  nextAnswerId = 1;
}
