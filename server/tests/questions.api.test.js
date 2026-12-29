import { describe, it, expect, beforeEach } from "vitest";
import request from "supertest";
import app from "../index.js";
import { clearQuestions } from "../data/questions.js";

const auth = (id) => ({ Authorization: `Bearer mock-token-${id}` });
const URL = "/api/products/1/questions";

const list = async (productId = 1) =>
  (await request(app).get(`/api/products/${productId}/questions`)).body.questions;
const ask = (body, headers = auth(1), productId = 1) =>
  request(app).post(`/api/products/${productId}/questions`).set(headers).send(body);
const answer = (questionId, body, headers = auth(2), productId = 1) =>
  request(app).post(`/api/products/${productId}/questions/${questionId}/answers`).set(headers).send(body);

beforeEach(() => clearQuestions());

describe("GET /api/products/:id/questions", () => {
  it("returns an empty list when a product has no questions", async () => {
    const res = await request(app).get(URL);
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ questions: [] });
  });

  it("lists questions with nested answers without a login (AC3)", async () => {
    const { body } = await ask({ text: "Is it 5G?" });
    await answer(body.question.id, { text: "Yes" });
    const res = await request(app).get(URL);
    expect(res.status).toBe(200);
    expect(res.body.questions).toHaveLength(1);
    expect(res.body.questions[0]).toMatchObject({
      text: "Is it 5G?",
      answers: [{ username: "demo", text: "Yes" }]
    });
  });

  it("returns 404 when listing questions of an unknown product", async () => {
    const res = await request(app).get("/api/products/999/questions");
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Product not found" });
  });
});

describe("POST /api/products/:id/questions", () => {
  it("creates a question and lists it on the product straight away (AC1)", async () => {
    const res = await ask({ text: "  Is it 5G?  " });
    expect(res.status).toBe(201);
    expect(res.body.question).toMatchObject({
      productId: 1, userId: 1, username: "testuser", text: "Is it 5G?", answers: []
    });
    expect(res.body.questions).toEqual([res.body.question]);
    expect(await list()).toEqual([res.body.question]);
  });

  it("puts a new question above older ones (AC1)", async () => {
    await ask({ text: "older" });
    const res = await ask({ text: "newer" });
    expect(res.body.questions.map((q) => q.text)).toEqual(["newer", "older"]);
  });

  it("takes the author from the token, not the request body", async () => {
    const res = await ask({ text: "hi", userId: 2, username: "demo" });
    expect(res.body.question).toMatchObject({ userId: 1, username: "testuser" });
  });

  it.each([
    { name: "no token", headers: {} },
    { name: "a malformed token", headers: { Authorization: "Bearer nonsense" } },
    { name: "a token for an unknown user", headers: auth(999) }
  ])("rejects a question with $name and stores nothing (AC2)", async ({ headers }) => {
    const res = await ask({ text: "hi" }, headers);
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: "Authentication required" });
    expect(await list()).toEqual([]);
  });

  it.each([
    { name: "missing", body: {} },
    { name: "blank", body: { text: "   " } },
    { name: "numeric", body: { text: 5 } }
  ])("returns 400 for $name question text", async ({ body }) => {
    const res = await ask(body);
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Question text is required" });
    expect(await list()).toEqual([]);
  });

  it("accepts a 1000-character question", async () => {
    const res = await ask({ text: "a".repeat(1000) });
    expect(res.status).toBe(201);
    expect(res.body.question.text).toHaveLength(1000);
  });

  it("returns 400 for a 1001-character question", async () => {
    const res = await ask({ text: "a".repeat(1001) });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Question text must be at most 1000 characters" });
  });

  it("returns 404 when asking about an unknown product", async () => {
    const res = await ask({ text: "hi" }, auth(1), 999);
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Product not found" });
  });
});

describe("POST /api/products/:id/questions/:questionId/answers", () => {
  it("nests an answer under its question, not as a new question (AC3)", async () => {
    const { body } = await ask({ text: "Is it 5G?" });
    const res = await answer(body.question.id, { text: " Yes " });
    expect(res.status).toBe(201);
    expect(res.body.answer).toMatchObject({ userId: 2, username: "demo", text: "Yes" });
    expect(res.body.questions).toEqual([{ ...body.question, answers: [res.body.answer] }]);
    expect(await list()).toEqual(res.body.questions);
  });

  it("answers only the targeted question when there are several (AC3)", async () => {
    const first = (await ask({ text: "first" })).body.question;
    await ask({ text: "second" });
    await answer(first.id, { text: "for the first" });
    const questions = await list();
    expect(questions.map((q) => [q.text, q.answers.map((a) => a.text)])).toEqual([
      ["second", []],
      ["first", ["for the first"]]
    ]);
  });

  it("rejects an answer without a login and stores nothing", async () => {
    const { body } = await ask({ text: "hi" });
    const res = await answer(body.question.id, { text: "x" }, {});
    expect(res.status).toBe(401);
    expect(res.body).toEqual({ error: "Authentication required" });
    expect((await list())[0].answers).toEqual([]);
  });

  it("returns 404 when answering an unknown question", async () => {
    const res = await answer(999, { text: "x" });
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Question not found" });
  });

  it("returns 404 when the question belongs to another product", async () => {
    const { body } = await ask({ text: "hi" });
    const res = await answer(body.question.id, { text: "x" }, auth(2), 2);
    expect(res.status).toBe(404);
    expect(res.body).toEqual({ error: "Question not found" });
    expect((await list())[0].answers).toEqual([]);
  });

  it("returns 400 for blank answer text", async () => {
    const { body } = await ask({ text: "hi" });
    const res = await answer(body.question.id, { text: " " });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Answer text is required" });
  });

  it("returns 400 for a 1001-character answer", async () => {
    const { body } = await ask({ text: "hi" });
    const res = await answer(body.question.id, { text: "a".repeat(1001) });
    expect(res.status).toBe(400);
    expect(res.body).toEqual({ error: "Answer text must be at most 1000 characters" });
  });
});

describe("products router", () => {
  it("still serves product detail and reviews next to the questions route", async () => {
    const detail = await request(app).get("/api/products/1");
    expect(detail.status).toBe(200);
    expect(detail.body).toMatchObject({ id: 1, name: "Samsung Galaxy S24" });
    const reviews = await request(app).get("/api/products/1/reviews");
    expect(reviews.status).toBe(200);
    expect(reviews.body.reviews).toEqual([]);
  });
});
