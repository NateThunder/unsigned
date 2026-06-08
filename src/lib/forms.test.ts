import { describe, expect, it } from "vitest";
import { encodeForm, validateRequired } from "./forms";

describe("encodeForm", () => {
  it("creates Netlify-compatible URL-encoded form data", () => {
    const result = new URLSearchParams(
      encodeForm({
        "form-name": "contact",
        email: "artist@example.com",
        consent: true,
        omitted: false,
      }),
    );

    expect(result.get("form-name")).toBe("contact");
    expect(result.get("email")).toBe("artist@example.com");
    expect(result.get("consent")).toBe("yes");
    expect(result.has("omitted")).toBe(false);
  });
});

describe("validateRequired", () => {
  it("returns errors for missing and whitespace-only values", () => {
    expect(
      validateRequired(
        { name: "Artist", email: "   ", message: "" },
        ["name", "email", "message"],
      ),
    ).toEqual({
      email: "This field is required.",
      message: "This field is required.",
    });
  });
});
