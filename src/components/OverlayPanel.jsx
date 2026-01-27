export default function OverlayPanel({ overlay }) {
  if (!overlay) {
    return null;
  }

  return (
    <div className="self-center rounded-3xl bg-slate-950/75 px-10 py-8 text-center text-white shadow-soft backdrop-blur">
      <h2 className="text-2xl font-semibold">{overlay.title}</h2>
      <p className="mt-2 text-sm text-slate-200">{overlay.description}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {overlay.actions.map((action) => (
          <button
            key={action.label}
            type="button"
            onClick={action.onClick}
            className={`rounded-full px-5 py-2 text-sm font-semibold shadow-lg transition hover:-translate-y-0.5 ${
              action.style === "primary"
                ? "bg-indigo-600 text-white shadow-indigo-500/40"
                : action.style === "success"
                  ? "bg-emerald-500 text-white"
                  : action.style === "danger"
                    ? "bg-rose-500 text-white"
                    : "bg-slate-100 text-slate-800"
            }`}
          >
            {action.label}
          </button>
        ))}
      </div>
    </div>
  );
}
