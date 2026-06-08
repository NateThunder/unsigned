import type { ApplicationStatus } from "./types";

export function canSubmitApplication(status: ApplicationStatus): boolean {
  return status === "open";
}

export function applicationStatusLabel(status: ApplicationStatus): string {
  if (status === "open") return "Applications open";
  if (status === "paused") return "Applications paused";
  return "Applications closed";
}
