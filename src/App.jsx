import { useEffect, useMemo, useState } from "react";

const APPS = [
  { name: "Spotify", primary: "#1db954", accent: "#0f172a" },
  { name: "Netflix", primary: "#e50914", accent: "#111827" },
  { name: "Airbnb", primary: "#ff5a5f", accent: "#fff1f2" },
  { name: "Slack", primary: "#4a154b", accent: "#f8fafc" },
  { name: "Notion", primary: "#111827", accent: "#f9fafb" },
  { name: "Figma", primary: "#a259ff", accent: "#111827" },
  { name: "Uber", primary: "#000000", accent: "#f4f4f5" },
  { name: "Twitch", primary: "#9146ff", accent: "#0f172a" },
  { name: "Instagram", primary: "#f58529", accent: "#9333ea" },
  { name: "LinkedIn", primary: "#0077b5", accent: "#e0f2fe" },
  { name: "YouTube", primary: "#ff0000", accent: "#111827" },
  { name: "Discord", primary: "#5865f2", accent: "#111827" },
  { name: "Duolingo", primary: "#58cc02", accent: "#f0fdf4" },
  { name: "Asana", primary: "#ff6363", accent: "#fff7ed" },
  { name: "Canva", primary: "#00c4cc", accent: "#0f172a" },
  { name: "Zoom", primary: "#2d8cff", accent: "#e0f2fe" },
  { name: "Pinterest", primary: "#e60023", accent: "#fff1f2" },
  { name: "Trello", primary: "#0052cc", accent: "#eff6ff" },
  { name: "WhatsApp", primary: "#25d366", accent: "#f0fdf4" },
  { name: "Dropbox", primary: "#2563eb", accent: "#e0f2fe" },
];

const TOTAL_ROUNDS = 20;
const ROUND_TIME = 10;

const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const createAppSvg = (app, showName) => {
  const safeApp = app ?? {
    name: "Application mystère",
    primary: "#0f172a",
    accent: "#94a3b8",
  };
  const title = showName ? safeApp.name : "";
  const subtitle = showName ? "Interface complète" : "";
  return `
    <svg width="900" height="560" viewBox="0 0 900 560" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${safeApp.primary}" />
          <stop offset="100%" stop-color="${safeApp.accent}" />
        </linearGradient>
      </defs>
      <rect width="900" height="560" rx="28" fill="url(#bg)" />
      <rect x="40" y="40" width="820" height="80" rx="20" fill="rgba(255,255,255,0.15)" />
      <circle cx="80" cy="80" r="18" fill="rgba(255,255,255,0.7)" />
      <rect x="120" y="60" width="240" height="18" rx="9" fill="rgba(255,255,255,0.5)" />
      <rect x="120" y="85" width="140" height="12" rx="6" fill="rgba(255,255,255,0.35)" />
      <text x="590" y="78" font-size="28" font-family="Arial" fill="white" font-weight="700">${title}</text>
      <text x="590" y="104" font-size="14" font-family="Arial" fill="rgba(255,255,255,0.7)">${subtitle}</text>
      <rect x="40" y="150" width="520" height="160" rx="24" fill="rgba(255,255,255,0.2)" />
      <rect x="40" y="330" width="320" height="180" rx="24" fill="rgba(255,255,255,0.18)" />
      <rect x="380" y="330" width="480" height="180" rx="24" fill="rgba(255,255,255,0.15)" />
      <circle cx="100" cy="220" r="34" fill="rgba(255,255,255,0.75)" />
      <rect x="160" y="200" width="300" height="20" rx="10" fill="rgba(255,255,255,0.6)" />
      <rect x="160" y="230" width="220" height="14" rx="7" fill="rgba(255,255,255,0.4)" />
      <rect x="160" y="255" width="180" height="14" rx="7" fill="rgba(255,255,255,0.4)" />
    </svg>
  `;
};

const svgToDataUri = (svg) => {
  const encoded = encodeURIComponent(svg)
    .replace(/'/g, "%27")
    .replace(/"/g, "%22");
  return `data:image/svg+xml,${encoded}`;
};

const buildConfetti = () =>
  Array.from({ length: 140 }, (_, index) => ({
    id: index,
    color: ["#f97316", "#22c55e", "#3b82f6", "#eab308", "#ec4899", "#14b8a6"][
      index % 6
    ],
    left: Math.random() * 100,
    x: Math.random() * 100,
    drift: (Math.random() - 0.5) * 200,
    delay: Math.random() * 2,
    duration: 3 + Math.random() * 2,
  }));

export default function App() {
  const [deck, setDeck] = useState([]);
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [timer, setTimer] = useState(ROUND_TIME);
  const [phase, setPhase] = useState("intro");
  const [confetti, setConfetti] = useState([]);

  const currentApp = deck[round - 1] ?? null;

  const cardImage = useMemo(() => {
    const svg = createAppSvg(currentApp, phase === "full" || phase === "final");
    return svgToDataUri(svg);
  }, [currentApp, phase]);

  useEffect(() => {
    if (phase !== "guess") {
      return;
    }

    setTimer(ROUND_TIME);
    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setPhase("reveal");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [phase]);

  const startGame = () => {
    const shuffled = shuffle(APPS).slice(0, TOTAL_ROUNDS);
    setDeck(shuffled);
    setRound(1);
    setScore(0);
    setConfetti([]);
    setPhase("guess");
  };

  const handleJudge = (correct) => {
    if (correct) {
      setScore((prev) => prev + 1);
    }
    setPhase("full");
  };

  const nextRound = () => {
    if (round >= TOTAL_ROUNDS) {
      setPhase("final");
      setConfetti(buildConfetti());
      return;
    }
    setRound((prev) => prev + 1);
    setPhase("guess");
  };

  const overlayContent = () => {
    switch (phase) {
      case "intro":
        return {
          title: "Prêt pour le quiz ?",
          description:
            "Le maître du jeu lance le compte à rebours, le joueur répond à l'oral.",
          actions: [
            { label: "Démarrer", onClick: startGame, style: "primary" },
          ],
        };
      case "reveal":
        return {
          title: "Temps écoulé",
          description: `Réponse : ${currentApp?.name ?? ""}. Le maître du jeu valide ?`,
          actions: [
            { label: "Oui", onClick: () => handleJudge(true), style: "success" },
            { label: "Non", onClick: () => handleJudge(false), style: "danger" },
          ],
        };
      case "full":
        return {
          title: "Écran complet",
          description:
            "Laissez quelques secondes pour commenter avant de passer à la suite.",
          actions: [
            {
              label: round >= TOTAL_ROUNDS ? "Voir le score final" : "Application suivante",
              onClick: nextRound,
              style: "primary",
            },
          ],
        };
      case "final":
        return {
          title: "Partie terminée",
          description: `Score final : ${score} / ${TOTAL_ROUNDS}.`,
          actions: [
            { label: "Rejouer", onClick: startGame, style: "secondary" },
          ],
        };
      default:
        return null;
    }
  };

  const overlay = overlayContent();

  return (
    <div className="min-h-screen px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-8">
        <header className="flex flex-wrap items-center justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Quiz interactif
            </p>
            <h1 className="text-3xl font-bold text-slate-900">
              Devine l'application
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              20 applications, 10 secondes pour deviner, validation par le maître du jeu.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 rounded-2xl bg-white px-6 py-4 shadow-soft">
            <div className="min-w-[90px]">
              <p className="text-xs uppercase text-slate-400">Manches</p>
              <p className="text-xl font-semibold text-slate-900">
                {round} / {TOTAL_ROUNDS}
              </p>
            </div>
            <div className="min-w-[90px]">
              <p className="text-xs uppercase text-slate-400">Score</p>
              <p className="text-xl font-semibold text-slate-900">{score}</p>
            </div>
            <div className="min-w-[90px]">
              <p className="text-xs uppercase text-slate-400">Temps</p>
              <p className="text-xl font-semibold text-slate-900">
                {phase === "guess" ? timer : ROUND_TIME}
              </p>
            </div>
          </div>
        </header>

        <main className="grid gap-6 lg:grid-cols-[2fr_1fr]">
          <section className="relative overflow-hidden rounded-3xl bg-white p-6 shadow-soft">
            <div className="relative h-[420px] overflow-hidden rounded-2xl bg-slate-950">
              <img
                src={cardImage}
                alt="Capture d'écran d'application"
                className={`h-full w-full object-cover transition-transform duration-500 ${
                  phase === "guess" ? "snippet-view" : ""
                }`}
              />
              {overlay && (
                <div className="absolute inset-0 flex flex-col justify-center gap-6 bg-gradient-to-br from-slate-950/95 via-slate-950/80 to-slate-900/60 p-10 text-white">
                  <div>
                    <h2 className="text-2xl font-semibold">{overlay.title}</h2>
                    <p className="mt-2 text-sm text-slate-200">{overlay.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-3">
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
              )}
            </div>
          </section>

          <section className="flex flex-col gap-6 rounded-3xl bg-white p-6 shadow-soft">
            <div>
              <h2 className="text-xl font-semibold text-slate-900">Étapes</h2>
              <ol className="mt-4 space-y-3 text-sm text-slate-600">
                <li>Un morceau de l'application s'affiche pendant 10 secondes.</li>
                <li>À la fin, la réponse apparaît, le maître valide (oui/non).</li>
                <li>L'écran complet s'affiche avant d'enchaîner.</li>
                <li>20 applications au total, puis score final + confettis.</li>
              </ol>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
              {phase === "guess"
                ? "Le joueur répond à l'oral pendant le compte à rebours."
                : phase === "full"
                  ? "Profitez du visuel complet pour commenter."
                  : phase === "final"
                    ? "Bravo ! Vous pouvez relancer une nouvelle partie."
                    : "Le maître du jeu démarre la partie quand tout le monde est prêt."}
            </div>
          </section>
        </main>
      </div>

      {phase === "final" && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          {confetti.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece"
              style={{
                backgroundColor: piece.color,
                left: `${piece.left}%`,
                animationDelay: `${piece.delay}s`,
                animationDuration: `${piece.duration}s`,
                "--x": `${piece.x}%`,
                "--drift": `${piece.drift}px`,
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}
