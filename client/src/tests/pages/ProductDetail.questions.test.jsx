import { describe, it, expect, vi, beforeEach } from "vitest";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Link, MemoryRouter, Routes, Route } from "react-router-dom";
import ProductDetail from "../../pages/ProductDetail.jsx";
import * as api from "../../api/client.js";

vi.mock("../../api/client.js", () => ({
  getProduct: vi.fn(), addToCart: vi.fn(), getReviews: vi.fn(), submitReview: vi.fn(),
  getQuestions: vi.fn(), submitQuestion: vi.fn(), submitAnswer: vi.fn()
}));

const question = (id, text) => ({ id, username: "demo", text, answers: [] });

const renderPage = () =>
  render(
    <MemoryRouter initialEntries={["/product/1"]}>
      <Link to="/product/2">other product</Link>
      <Routes><Route path="/product/:id" element={<ProductDetail />} /></Routes>
    </MemoryRouter>
  );

beforeEach(() => {
  vi.resetAllMocks();
  api.getProduct.mockImplementation(async (id) => ({
    id: Number(id), name: `Product ${id}`, price: 10, description: "d", image: "x.svg", averageRating: 0, reviewCount: 0
  }));
  api.getReviews.mockResolvedValue({ reviews: [], averageRating: 0, reviewCount: 0 });
  api.getQuestions.mockImplementation(async (id) => ({ questions: [question(id * 10, `about ${id}`)] }));
});

describe("ProductDetail questions", () => {
  it("shows the Q&A section with the loaded product's questions", async () => {
    renderPage();
    expect(await screen.findByTestId("question-10")).toHaveTextContent("about 1");
    expect(screen.getByTestId("questions-section")).toBeInTheDocument();
    expect(api.getQuestions).toHaveBeenCalledWith(1);
  });

  it("carries no question, draft or late response over to another product", async () => {
    localStorage.setItem("user", JSON.stringify({ id: 1, username: "testuser", token: "mock-token-1" }));
    let finishAsk;
    api.submitQuestion.mockReturnValue(new Promise((resolve) => { finishAsk = resolve; }));
    renderPage();
    await screen.findByTestId("question-10");
    await userEvent.type(screen.getByTestId("question-text"), "for product 1");
    await userEvent.click(screen.getByTestId("question-submit"));

    await userEvent.click(screen.getByText("other product"));
    expect(await screen.findByTestId("question-20")).toHaveTextContent("about 2");
    expect(screen.queryByTestId("question-10")).not.toBeInTheDocument();
    expect(screen.getByTestId("question-text")).toHaveValue("");

    await act(async () => finishAsk({ question: question(11, "for product 1"), questions: [] }));
    expect(screen.queryByTestId("question-11")).not.toBeInTheDocument();
  });
});
