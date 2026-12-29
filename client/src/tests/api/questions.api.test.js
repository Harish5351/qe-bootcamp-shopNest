import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { getQuestions, submitAnswer, submitQuestion } from "../../api/client.js";

const mockFetch = (body, ok = true) =>
  vi.fn().mockResolvedValue({ ok, json: () => Promise.resolve(body) });

beforeEach(() => vi.stubGlobal("fetch", mockFetch({})));
afterEach(() => vi.unstubAllGlobals());

describe("questions API client", () => {
  it("getQuestions GETs the product's questions", async () => {
    const payload = { questions: [{ id: 1, text: "hi", answers: [] }] };
    vi.stubGlobal("fetch", mockFetch(payload));
    await expect(getQuestions(3)).resolves.toEqual(payload);
    const [url, opts] = fetch.mock.calls[0];
    expect(url).toBe("/api/products/3/questions");
    expect(opts.method).toBeUndefined();
  });

  it("submitQuestion POSTs the text with the stored login token (AC1)", async () => {
    localStorage.setItem("user", JSON.stringify({ id: 1, username: "testuser", token: "mock-token-1" }));
    await submitQuestion(3, "Is it 5G?");
    const [url, opts] = fetch.mock.calls[0];
    expect(url).toBe("/api/products/3/questions");
    expect(opts.method).toBe("POST");
    expect(opts.headers.Authorization).toBe("Bearer mock-token-1");
    expect(JSON.parse(opts.body)).toEqual({ text: "Is it 5G?" });
  });

  it("submitAnswer POSTs the text to the question's answers path (AC3)", async () => {
    await submitAnswer(3, 8, "Yes");
    const [url, opts] = fetch.mock.calls[0];
    expect(url).toBe("/api/products/3/questions/8/answers");
    expect(opts.method).toBe("POST");
    expect(JSON.parse(opts.body)).toEqual({ text: "Yes" });
  });

  it("submitQuestion throws the server's error message", async () => {
    vi.stubGlobal("fetch", mockFetch({ error: "Authentication required" }, false));
    await expect(submitQuestion(3, "hi")).rejects.toThrow("Authentication required");
  });
});
