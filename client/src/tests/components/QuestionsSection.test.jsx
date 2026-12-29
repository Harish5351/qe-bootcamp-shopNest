import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import QuestionsSection from "../../components/QuestionsSection.jsx";
import * as api from "../../api/client.js";

vi.mock("../../api/client.js", () => ({
  getQuestions: vi.fn(), submitQuestion: vi.fn(), submitAnswer: vi.fn()
}));

const user = { id: 1, username: "testuser", token: "mock-token-1" };
const question = (id, text, answers = []) => ({ id, productId: 1, userId: 2, username: "demo", text, answers });
const answer = (id, text) => ({ id, userId: 1, username: "testuser", text });

const section = (productId = 1) => <MemoryRouter><QuestionsSection productId={productId} /></MemoryRouter>;
const renderSection = () => render(section());

const deferred = () => {
  const d = {};
  d.promise = new Promise((resolve, reject) => Object.assign(d, { resolve, reject }));
  return d;
};

const ask = async (text) => {
  await userEvent.type(screen.getByTestId("question-text"), text);
  await userEvent.click(screen.getByTestId("question-submit"));
};
const rowIds = (testId) => [...screen.getByTestId(testId).children].map((li) => li.dataset.testid);

let toasts;
const onToast = (e) => toasts.push(e.detail.message);

beforeEach(() => {
  vi.resetAllMocks();
  toasts = [];
  window.addEventListener("shopnest:toast", onToast);
});
afterEach(() => window.removeEventListener("shopnest:toast", onToast));

describe("QuestionsSection - viewing", () => {
  it("shows a loading message while questions load", async () => {
    const load = deferred();
    api.getQuestions.mockReturnValue(load.promise);
    renderSection();
    expect(screen.getByTestId("questions-loading")).toHaveTextContent("Loading questions...");
    await act(async () => load.resolve({ questions: [question(1, "hi")] }));
    expect(screen.queryByTestId("questions-loading")).not.toBeInTheDocument();
  });

  it("shows 'No questions yet' for an empty list", async () => {
    api.getQuestions.mockResolvedValue({ questions: [] });
    renderSection();
    expect(await screen.findByTestId("questions-empty")).toHaveTextContent("No questions yet");
    expect(screen.queryByTestId("question-list")).not.toBeInTheDocument();
  });

  it("lists questions with each answer under the right question (AC3)", async () => {
    api.getQuestions.mockResolvedValue({
      questions: [question(2, "Is it 5G?", [answer(9, "Yes")]), question(1, "Is it heavy?")]
    });
    renderSection();
    const answered = await screen.findByTestId("question-2");
    expect(within(answered).getByTestId("question-body-2")).toHaveTextContent("demo asked: Is it 5G?");
    expect(within(answered).getByTestId("answer-9")).toHaveTextContent("testuser answered: Yes");
    expect(within(screen.getByTestId("question-1")).queryByTestId("answer-list-1")).not.toBeInTheDocument();
    expect(rowIds("question-list")).toEqual(["question-2", "question-1"]);
  });

  it("shows an error, not a blank section, when loading fails", async () => {
    api.getQuestions.mockRejectedValue(new Error("offline"));
    renderSection();
    expect(await screen.findByTestId("questions-error")).toHaveTextContent("Could not load questions");
    expect(screen.queryByTestId("questions-loading")).not.toBeInTheDocument();
  });

  it("ignores a late load for a previous product", async () => {
    const old = deferred();
    api.getQuestions.mockReturnValueOnce(old.promise).mockResolvedValueOnce({ questions: [question(5, "new product")] });
    const { rerender } = renderSection();
    rerender(section(2));
    await screen.findByTestId("question-5");
    await act(async () => old.resolve({ questions: [question(1, "old product")] }));
    expect(rowIds("question-list")).toEqual(["question-5"]);
  });

  it("ignores a late load failure for a previous product", async () => {
    const old = deferred();
    api.getQuestions.mockReturnValueOnce(old.promise).mockReturnValueOnce(new Promise(() => {}));
    const { rerender } = renderSection();
    rerender(section(2));
    await act(async () => old.reject(new Error("offline")));
    expect(screen.queryByTestId("questions-error")).not.toBeInTheDocument();
    expect(screen.getByTestId("questions-loading")).toBeInTheDocument();
  });
});

describe("QuestionsSection - logged out", () => {
  beforeEach(() => api.getQuestions.mockResolvedValue({ questions: [question(1, "hi")] }));

  it("asks logged-out users to log in and shows no question form (AC2)", async () => {
    renderSection();
    await screen.findByTestId("question-1");
    expect(screen.getByTestId("question-login-prompt")).toHaveTextContent("Log in to ask or answer a question.");
    expect(screen.getByTestId("question-login-link")).toHaveAttribute("href", "/login");
    expect(screen.queryByTestId("question-form")).not.toBeInTheDocument();
  });

  it("shows questions to logged-out users without answer forms", async () => {
    renderSection();
    expect(await screen.findByTestId("question-1")).toHaveTextContent("hi");
    expect(screen.queryByTestId("answer-form-1")).not.toBeInTheDocument();
  });
});

describe("QuestionsSection - logged in", () => {
  beforeEach(() => localStorage.setItem("user", JSON.stringify(user)));

  it("adds a submitted question to the top of the list without a reload (AC1)", async () => {
    api.getQuestions.mockResolvedValue({ questions: [question(1, "older")] });
    api.submitQuestion.mockResolvedValue({ question: question(2, "newer"), questions: [] });
    renderSection();
    await screen.findByTestId("question-1");
    await ask("newer");
    expect(await screen.findByTestId("question-2")).toHaveTextContent("newer");
    expect(rowIds("question-list")).toEqual(["question-2", "question-1"]);
    expect(api.submitQuestion).toHaveBeenCalledWith(1, "newer");
    expect(api.getQuestions).toHaveBeenCalledTimes(1);
    expect(toasts).toEqual(["Question submitted!"]);
  });

  it("shows the server error and leaves the list unchanged when asking fails", async () => {
    api.getQuestions.mockResolvedValue({ questions: [question(1, "older")] });
    api.submitQuestion.mockRejectedValue(new Error("Authentication required"));
    renderSection();
    await screen.findByTestId("question-1");
    await ask("newer");
    expect(await screen.findByTestId("question-error")).toHaveTextContent("Authentication required");
    expect(rowIds("question-list")).toEqual(["question-1"]);
    expect(toasts).toEqual([]);
  });

  it("adds a submitted answer above older answers of the same question (AC3)", async () => {
    api.getQuestions.mockResolvedValue({
      questions: [question(2, "Is it 5G?", [answer(8, "Maybe")]), question(1, "Is it heavy?")]
    });
    api.submitAnswer.mockResolvedValue({ answer: answer(9, "Yes"), questions: [] });
    renderSection();
    await userEvent.type(await screen.findByTestId("answer-text-2"), "Yes");
    await userEvent.click(screen.getByTestId("answer-submit-2"));
    expect(await screen.findByTestId("answer-9")).toHaveTextContent("testuser answered: Yes");
    expect(rowIds("answer-list-2")).toEqual(["answer-9", "answer-8"]);
    expect(rowIds("question-list")).toEqual(["question-2", "question-1"]);
    expect(screen.queryByTestId("answer-list-1")).not.toBeInTheDocument();
    expect(api.submitAnswer).toHaveBeenCalledWith(1, 2, "Yes");
    expect(toasts).toEqual(["Answer submitted!"]);
  });

  it("keeps a new question when the slow first load returns an older list (AC1)", async () => {
    const load = deferred();
    api.getQuestions.mockReturnValue(load.promise);
    api.submitQuestion.mockResolvedValue({
      question: question(2, "newer"), questions: [question(2, "newer"), question(1, "older")]
    });
    renderSection();
    await ask("newer");
    await screen.findByTestId("question-2");
    await act(async () => load.resolve({ questions: [question(1, "older")] }));
    expect(rowIds("question-list")).toEqual(["question-2", "question-1"]);
  });

  it("keeps a new question when the slow first load fails (AC1)", async () => {
    const load = deferred();
    api.getQuestions.mockReturnValue(load.promise);
    api.submitQuestion.mockResolvedValue({ question: question(2, "newer"), questions: [question(2, "newer")] });
    renderSection();
    await ask("newer");
    await screen.findByTestId("question-2");
    await act(async () => load.reject(new Error("offline")));
    expect(rowIds("question-list")).toEqual(["question-2"]);
    expect(screen.queryByTestId("questions-error")).not.toBeInTheDocument();
  });

  it("shows a new question once when the first load already includes it (AC1)", async () => {
    const load = deferred();
    const submit = deferred();
    api.getQuestions.mockReturnValue(load.promise);
    api.submitQuestion.mockReturnValue(submit.promise);
    renderSection();
    await ask("newer");
    await act(async () => load.resolve({ questions: [question(2, "newer")] }));
    await act(async () => submit.resolve({ question: question(2, "newer"), questions: [question(2, "newer")] }));
    expect(rowIds("question-list")).toEqual(["question-2"]);
  });
});
