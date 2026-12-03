import { create } from "zustand";

type RequestOutcome =
  { status: "success" } | { status: "failure"; reason: string };

type RequestHistory = {
  lastRequest:
    | { status: "success"; completedAt: number; durationMs: number }
    | {
        status: "failure";
        reason: string;
        completedAt: number;
        durationMs: number;
      }
    | null;
  recordRequest: (outcome: RequestOutcome, startedAt: number) => void;
};

export const useRequestHistory = create<RequestHistory>((set) => ({
  lastRequest: null,
  recordRequest: (outcome, startedAt) =>
    set({
      lastRequest: {
        ...outcome,
        completedAt: Date.now(),
        durationMs: Math.round(performance.now() - startedAt),
      },
    }),
}));
