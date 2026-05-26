import type { SymbolSearchStimulus } from "@/domain/types/question.types";

function SymbolToken({
  value,
  emphasized = false
}: {
  value: string;
  emphasized?: boolean;
}) {
  return (
    <span className={`symbol-token${emphasized ? " symbol-token-emphasis" : ""}`}>
      {value}
    </span>
  );
}

export function SymbolSearchRenderer({
  stimulus
}: {
  stimulus: SymbolSearchStimulus;
}) {
  return (
    <div className="stimulus-board stimulus-board-emphasis">
      <div className="symbol-search-layout">
        <section className="symbol-search-cluster">
          <span className="stimulus-board-kicker">Alvos</span>
          <div className="symbol-token-row">
            {stimulus.targets.map((target, index) => (
              <SymbolToken
                key={`${target}-${index}`}
                value={target}
                emphasized
              />
            ))}
          </div>
        </section>

        <section className="symbol-search-cluster symbol-search-row">
          <span className="stimulus-board-kicker">Linha de busca</span>
          <div className="symbol-token-row">
            {stimulus.searchRow.map((symbol, index) => (
              <SymbolToken key={`${symbol}-${index}`} value={symbol} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
