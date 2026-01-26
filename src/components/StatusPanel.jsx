export default function StatusPanel({ round, totalRounds, score, timer, showRounds }) {
  return (
    <div className="flex flex-wrap gap-4 rounded-2xl bg-white/90 px-6 py-4 shadow-soft backdrop-blur">
      {showRounds && (
        <div className="min-w-[90px]">
          <p className="text-xs uppercase text-slate-400">Manches</p>
          <p className="text-xl font-semibold text-slate-900">
            {round} / {totalRounds}
          </p>
        </div>
      )}
      <div className="min-w-[90px]">
        <p className="text-xs uppercase text-slate-400">Score</p>
        <p className="text-xl font-semibold text-slate-900">{score}</p>
      </div>
      <div className="min-w-[90px]">
        <p className="text-xs uppercase text-slate-400">Temps</p>
        <p className="text-xl font-semibold text-slate-900">{timer}</p>
      </div>
    </div>
  );
}
