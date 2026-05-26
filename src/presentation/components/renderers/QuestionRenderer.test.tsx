import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { questionExampleBank } from "@/data/itemBank.examples";
import type { PublicQuestion } from "@/domain/types/question.types";
import { toPublicQuestion } from "@/domain/services/questionSanitizer";
import { QuestionRenderer, type QuestionResponseDraft } from "./QuestionRenderer";

function createDraft(question: PublicQuestion): QuestionResponseDraft {
  switch (question.responseFormat.type) {
    case "MULTIPLE_CHOICE_SINGLE_ANSWER":
    case "BINARY_CHOICE":
      return {
        selectedOptionIds: [question.responseFormat.options[0]?.id ?? ""].filter(Boolean),
        textAnswer: "",
        numericAnswer: "",
        sequenceAnswer: "",
        selectedEntityIds: []
      };
    case "MULTIPLE_CHOICE_MULTI_ANSWER":
      return {
        selectedOptionIds: question.responseFormat.options.slice(0, 1).map((option) => option.id),
        textAnswer: "",
        numericAnswer: "",
        sequenceAnswer: "",
        selectedEntityIds: []
      };
    case "TEXT_INPUT":
      return {
        selectedOptionIds: [],
        textAnswer: "resposta exemplo",
        numericAnswer: "",
        sequenceAnswer: "",
        selectedEntityIds: []
      };
    case "NUMERIC_INPUT":
      return {
        selectedOptionIds: [],
        textAnswer: "",
        numericAnswer: "123",
        sequenceAnswer: "",
        selectedEntityIds: []
      };
    case "SEQUENCE_RECALL":
      return {
        selectedOptionIds: [],
        textAnswer: "",
        numericAnswer: "",
        sequenceAnswer: "1 2 3 4 5",
        selectedEntityIds: []
      };
    case "VISUAL_SEARCH_SELECTION":
      return {
        selectedOptionIds: [],
        textAnswer: "",
        numericAnswer: "",
        sequenceAnswer: "",
        selectedEntityIds:
          question.content.stimulus.type === "GRID_SELECTION"
            ? [question.content.stimulus.cells[0]?.id ?? ""].filter(Boolean)
            : []
      };
    default:
      return {
        selectedOptionIds: [],
        textAnswer: "",
        numericAnswer: "",
        sequenceAnswer: "",
        selectedEntityIds: []
      };
  }
}

describe("QuestionRenderer", () => {
  it("renders every example question kind from the example bank", () => {
    expect(questionExampleBank.length).toBeGreaterThanOrEqual(18);

    for (const question of questionExampleBank) {
      const publicQuestion = toPublicQuestion(question);
      const markup = renderToStaticMarkup(
        <QuestionRenderer
          question={publicQuestion}
          response={createDraft(publicQuestion)}
          elapsedMs={5000}
          onSelectOption={() => undefined}
          onToggleOption={() => undefined}
          onTextAnswerChange={() => undefined}
          onNumericAnswerChange={() => undefined}
          onSequenceAnswerChange={() => undefined}
          onToggleEntity={() => undefined}
        />
      );

      expect(markup.length).toBeGreaterThan(0);
      expect(markup).not.toContain("answerKey");
    }
  });
});
