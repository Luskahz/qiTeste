import "server-only";

import { sanitizeItemBank } from "@/domain/services/questionSanitizer";
import type { PublicQuestion } from "@/domain/types/question.types";
import { privateItemBank } from "./itemBank.private";

export function getPublicItemBank(): PublicQuestion[] {
  return sanitizeItemBank(
    privateItemBank.filter((question) => question.status === "ACTIVE")
  );
}
