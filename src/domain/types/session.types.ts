export interface TestSession {
  testSessionId: string;
  userId: string | null;
  anonymousId: string | null;
  testName: string;
  itemBankVersion: string;
  startedAt: string;
}
