import { Router } from "express";
import { getProductById } from "../data/products.js";
import { findUserById } from "../data/users.js";
import { getQuestions, getQuestion, addQuestion, addAnswer } from "../data/questions.js";
import { requireAuth } from "../utils/auth.js";
import { validateQaText } from "../utils/questions.js";

const router = Router({ mergeParams: true });

router.use((req, res, next) => {
  const product = getProductById(req.params.id);
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  req.product = product;
  next();
});

router.get("/", (req, res) => {
  res.json({ questions: getQuestions(req.product.id) });
});

router.post("/", requireAuth, (req, res) => {
  let text;
  try {
    text = validateQaText(req.body.text, "Question");
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
  const question = addQuestion(req.product.id, findUserById(req.userId), text);
  res.status(201).json({ question, questions: getQuestions(req.product.id) });
});

router.post("/:questionId/answers", requireAuth, (req, res) => {
  const question = getQuestion(req.product.id, req.params.questionId);
  if (!question) {
    return res.status(404).json({ error: "Question not found" });
  }
  let text;
  try {
    text = validateQaText(req.body.text, "Answer");
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
  const answer = addAnswer(question, findUserById(req.userId), text);
  res.status(201).json({ answer, questions: getQuestions(req.product.id) });
});

export default router;
