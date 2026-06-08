import { describe, expect, it } from "vitest";
import {
  applicationStatusLabel,
  canSubmitApplication,
} from "./application";

describe("application status", () => {
  it("only accepts submissions while applications are open", () => {
    expect(canSubmitApplication("open")).toBe(true);
    expect(canSubmitApplication("paused")).toBe(false);
    expect(canSubmitApplication("closed")).toBe(false);
  });

  it.each([
    ["open", "Applications open"],
    ["paused", "Applications paused"],
    ["closed", "Applications closed"],
  ] as const)("labels the %s state", (status, label) => {
    expect(applicationStatusLabel(status)).toBe(label);
  });
});
