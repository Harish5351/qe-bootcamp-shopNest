import { describe, it, expect, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import QaForm from "../../components/QaForm.jsx";

const renderForm = (props = {}) => {
  const onSubmit = props.onSubmit || vi.fn().mockResolvedValue();
  render(<QaForm name="question" label="Your question" submitLabel="Submit question" {...props} onSubmit={onSubmit} />);
  return onSubmit;
};
const box = () => screen.getByTestId("question-text");
const button = () => screen.getByTestId("question-submit");

describe("QaForm", () => {
  it("submits the text and clears the box", async () => {
    const onSubmit = renderForm();
    await userEvent.type(screen.getByLabelText("Your question"), "Is it 5G?");
    await userEvent.click(button());
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit).toHaveBeenCalledWith("Is it 5G?");
    await waitFor(() => expect(box()).toHaveValue(""));
  });

  it.each([
    { name: "empty", value: "" },
    { name: "only spaces", value: "   " }
  ])("shows a message and does not submit when the text is $name", async ({ value }) => {
    const onSubmit = renderForm();
    if (value) await userEvent.type(box(), value);
    await userEvent.click(button());
    expect(screen.getByRole("alert")).toHaveTextContent("Please enter your question");
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("shows the error and keeps the text when the submit fails", async () => {
    renderForm({ onSubmit: vi.fn().mockRejectedValue(new Error("Authentication required")) });
    await userEvent.type(box(), "Is it 5G?");
    await userEvent.click(button());
    expect(await screen.findByTestId("question-error")).toHaveTextContent("Authentication required");
    expect(box()).toHaveValue("Is it 5G?");
    expect(button()).toBeEnabled();
  });

  it("clears the old error on a successful retry", async () => {
    renderForm({ onSubmit: vi.fn().mockRejectedValueOnce(new Error("offline")).mockResolvedValueOnce() });
    await userEvent.type(box(), "hi");
    await userEvent.click(button());
    await screen.findByTestId("question-error");
    await userEvent.click(button());
    await waitFor(() => expect(box()).toHaveValue(""));
    expect(screen.queryByTestId("question-error")).not.toBeInTheDocument();
  });

  it("disables the button while submitting and enables it afterwards", async () => {
    let finish;
    renderForm({ onSubmit: vi.fn(() => new Promise((resolve) => { finish = resolve; })) });
    await userEvent.type(box(), "hi");
    await userEvent.click(button());
    expect(button()).toBeDisabled();
    finish();
    await waitFor(() => expect(button()).toBeEnabled());
  });

  it("stops input at 1000 characters", async () => {
    renderForm();
    await userEvent.click(box());
    await userEvent.paste("a".repeat(1001));
    expect(box().value).toHaveLength(1000);
  });

  it("adds the id suffix to every test id", async () => {
    renderForm({ name: "answer", idSuffix: "-7" });
    expect(screen.getByTestId("answer-form-7")).toBeInTheDocument();
    expect(screen.getByTestId("answer-text-7")).toBeInTheDocument();
    await userEvent.click(screen.getByTestId("answer-submit-7"));
    expect(screen.getByTestId("answer-error-7")).toHaveTextContent("Please enter your answer");
  });
});
