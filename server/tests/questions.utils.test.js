import { describe, it, expect } from "vitest";
import { validateQaText } from "../utils/questions.js";

describe("validateQaText", () => {
  it("returns the text trimmed", () => {
    expect(validateQaText("  Does it have 5G?  ", "Question")).toBe("Does it have 5G?");
  });

  it.each([
    { name: "undefined", value: undefined },
    { name: "null", value: null },
    { name: "a number", value: 42 },
    { name: "an array", value: ["hi"] },
    { name: "an object", value: { text: "hi" } }
  ])("rejects $name as text", ({ value }) => {
    expect(() => validateQaText(value, "Question")).toThrow("Question text is required");
  });

  it.each([
    { name: '""', value: "" },
    { name: '"   "', value: "   " }
  ])("rejects blank text $name", ({ value }) => {
    expect(() => validateQaText(value, "Question")).toThrow("Question text is required");
  });

  it.each([1, 1000])("accepts text of %i character(s)", (length) => {
    const text = "a".repeat(length);
    expect(validateQaText(text, "Question")).toBe(text);
  });

  it("rejects text of 1001 characters", () => {
    expect(() => validateQaText("a".repeat(1001), "Question")).toThrow(
      "Question text must be at most 1000 characters"
    );
  });

  it("measures the limit after trimming", () => {
    const text = "a".repeat(1000);
    expect(validateQaText(`  ${text}  `, "Question")).toBe(text);
  });

  it("uses the label in the required message", () => {
    expect(() => validateQaText("", "Answer")).toThrow("Answer text is required");
  });

  it("uses the label in the too-long message", () => {
    expect(() => validateQaText("a".repeat(1001), "Answer")).toThrow(
      "Answer text must be at most 1000 characters"
    );
  });
});
