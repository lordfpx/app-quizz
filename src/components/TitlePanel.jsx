export default function TitlePanel({ hidden }) {
  if (hidden) {
    return null;
  }

  return (
    <div className="max-w-xl rounded-2xl bg-white/90 p-5 shadow-soft backdrop-blur">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
        Quiz interactif
      </p>
      <h1 className="text-3xl font-bold text-slate-900">Devine l'application</h1>
      <p className="mt-2 text-sm text-slate-600">
        20 applications, 10 secondes pour deviner, validation par le maître du jeu.
      </p>
    </div>
  );
}
