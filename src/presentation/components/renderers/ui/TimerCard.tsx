import { formatDurationMs } from "@/presentation/utils/formatters";

interface TimerCardProps {
  remainingMs: number;
  totalMs: number;
}

export function TimerCard({ remainingMs, totalMs }: TimerCardProps) {
  return (
    <div className="timer-card">
      <div className="timer-card-topline">
        <span>Tempo restante</span>
        <strong>{formatDurationMs(remainingMs)}</strong>
      </div>
      <progress className="progress-bar" value={remainingMs} max={totalMs} />
    </div>
  );
}
