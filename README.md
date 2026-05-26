# Bateria Cognitiva Simples — Registro de Métricas

Aplicação experimental em Next.js para coleta de métricas de desempenho em tarefas
cognitivas simples.

## Disclaimer

> Instrumento experimental de coleta de métricas. Não é teste psicológico
> padronizado e não fornece QI clínico.

## Como executar

```bash
npm install
npm run dev
```

Depois, abra `http://localhost:3000`.

## Arquitetura

```txt
app/
  api/test/submit/route.ts
  layout.tsx
  page.tsx

src/
  data/
    itemBank.private.ts
    itemBank.public.ts

  domain/
    types/
    services/

  application/
    useCases/

  presentation/
    components/
    pages/
    utils/
```

## Princípios implementados

- O frontend recebe apenas `PublicQuestion`.
- O gabarito fica em `itemBank.private.ts`.
- A correção usa `optionId`, nunca índice visual.
- A resposta do usuário é corrigida na rota privada `POST /api/test/submit`.
- As métricas e o relatório final são calculados em funções puras.
- O resultado final usa linguagem técnica e não clínica.

## Estruturas principais

- `Question` e `PublicQuestion`
- `UserAnswerAttempt`
- `DerivedMetrics`
- `TestSession`
- `FinalReport`

## Métricas coletadas

- tempo de resposta
- primeira interação
- trocas de alternativa
- perda de foco
- timeout
- questão pulada
- device/browser/locale/timezone
- speed score
- efficiency score
- hesitation index
- confidence proxy
- métricas por domínio, subdomínio e dificuldade

## Exportações

Na tela final, a aplicação exporta:

- relatório final completo
- tentativas corrigidas por questão
