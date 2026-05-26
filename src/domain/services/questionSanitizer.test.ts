import { describe, expect, it } from "vitest";

import { questionExamplesByKind } from "@/data/itemBank.examples";
import { toPublicQuestion } from "./questionSanitizer";

describe("toPublicQuestion", () => {
  it("never exposes answerKey or audit metadata to the frontend", () => {
    const privateQuestion = questionExamplesByKind.MATRIX_REASONING;
    const publicQuestion = toPublicQuestion(privateQuestion);

    expect(publicQuestion).not.toHaveProperty("answerKey");
    expect(publicQuestion).not.toHaveProperty("audit");
    expect(publicQuestion).toMatchObject({
      id: privateQuestion.id,
      kind: privateQuestion.kind,
      responseFormat: privateQuestion.responseFormat
    });
  });
});
