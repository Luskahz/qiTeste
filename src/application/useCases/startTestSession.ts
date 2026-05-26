import type { TestSession } from "@/domain/types/session.types";

export interface StartTestSessionInput {
  testName: string;
  itemBankVersion: string;
  userId?: string | null;
  anonymousId?: string | null;
}

export function startTestSession(input: StartTestSessionInput): TestSession {
  return {
    testSessionId: `test-session-${crypto.randomUUID()}`,
    userId: input.userId ?? null,
    anonymousId: input.anonymousId ?? crypto.randomUUID(),
    testName: input.testName,
    itemBankVersion: input.itemBankVersion,
    startedAt: new Date().toISOString()
  };
}
