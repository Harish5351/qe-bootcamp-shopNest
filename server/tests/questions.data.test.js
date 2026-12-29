import { describe, it, expect, beforeEach } from "vitest";
import { addAnswer, addQuestion, clearQuestions, getQuestion, getQuestions } from "../data/questions.js";
import { findUserById } from "../data/users.js";

const testuser = { id: 1, username: "testuser", password: "secret" };
const demo = { id: 2, username: "demo", password: "secret" };

beforeEach(() => clearQuestions());

describe("questions store", () => {
  it("addQuestion stores the author, text and an empty answer list (AC1)", () => {
    const question = addQuestion("3", testuser, "Is it waterproof?");
    expect(question).toEqual({
      id: 1,
      productId: 3,
      userId: 1,
      username: "testuser",
      text: "Is it waterproof?",
      createdAt: expect.stringMatching(/^\d{4}-\d{2}-\d{2}T.*Z$/),
      answers: []
    });
    expect(getQuestions(3)).toEqual([question]);
  });

  it("getQuestions returns the most recent question first", () => {
    addQuestion(1, testuser, "first");
    addQuestion(1, testuser, "second");
    expect(getQuestions(1).map((q) => q.text)).toEqual(["second", "first"]);
  });

  it("getQuestions returns an empty list for a product with no questions", () => {
    expect(getQuestions(5)).toEqual([]);
  });

  it("getQuestions keeps each product's questions separate (AC1)", () => {
    addQuestion(1, testuser, "about 1");
    addQuestion(2, testuser, "about 2");
    expect(getQuestions(1).map((q) => q.text)).toEqual(["about 1"]);
    expect(getQuestions(2).map((q) => q.text)).toEqual(["about 2"]);
  });

  it("getQuestion accepts ids as strings from the URL", () => {
    const question = addQuestion(1, testuser, "hi");
    expect(getQuestion("1", String(question.id))).toEqual(question);
  });

  it("getQuestion returns undefined for a question on another product", () => {
    const question = addQuestion(1, testuser, "hi");
    expect(getQuestion(2, question.id)).toBeUndefined();
  });

  it("getQuestion returns undefined for a non-numeric id", () => {
    addQuestion(1, testuser, "hi");
    expect(getQuestion(1, "abc")).toBeUndefined();
  });

  it("addAnswer nests the most recent answer first under its question (AC3)", () => {
    const question = addQuestion(1, testuser, "hi");
    addAnswer(question, demo, "older");
    const newest = addAnswer(question, demo, "newer");
    expect(newest).toEqual({ id: 2, userId: 2, username: "demo", text: "newer", createdAt: expect.any(String) });
    expect(getQuestions(1)).toHaveLength(1);
    expect(getQuestions(1)[0].answers.map((a) => a.text)).toEqual(["newer", "older"]);
  });

  it("clearQuestions empties the store and restarts ids", () => {
    addAnswer(addQuestion(1, testuser, "old"), demo, "old answer");
    clearQuestions();
    expect(getQuestions(1)).toEqual([]);
    const question = addQuestion(1, testuser, "new");
    expect(question.id).toBe(1);
    expect(addAnswer(question, demo, "new answer").id).toBe(1);
  });
});

describe("findUserById", () => {
  it("findUserById returns the matching user", () => {
    expect(findUserById(2).username).toBe("demo");
  });

  it("findUserById returns undefined for an unknown id", () => {
    expect(findUserById(999)).toBeUndefined();
  });

  it("findUserById does not match a string id", () => {
    expect(findUserById("1")).toBeUndefined();
  });
});
