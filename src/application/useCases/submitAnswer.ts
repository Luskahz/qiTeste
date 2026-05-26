import type { SubmitAnswerCommand, SubmitAnswerResult } from "@/domain/types/answer.types";

export async function submitAnswer(
  command: SubmitAnswerCommand
): Promise<SubmitAnswerResult> {
  const response = await fetch("/api/test/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(command)
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as
      | { error?: string }
      | null;

    throw new Error(payload?.error ?? "Não foi possível corrigir a resposta.");
  }

  return (await response.json()) as SubmitAnswerResult;
}
