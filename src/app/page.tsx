"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { TRIVIA_DATA, MOVIE_LIST } from "../triviaData";
import confetti from "canvas-confetti";

type ActiveQuestion = { categoryIndex: number; questionIndex: number };

function qKey(ci: number, qi: number) {
  return `${ci}-${qi}`;
}

export default function TriviaGame() {
  const [team1Name, setTeam1Name] = useState("");
  const [team2Name, setTeam2Name] = useState("");
  const [team1Score, setTeam1Score] = useState(0);
  const [team2Score, setTeam2Score] = useState(0);
  const [active, setActive] = useState<ActiveQuestion | null>(null);
  const [used, setUsed] = useState<Set<string>>(new Set());
  const [answerShown, setAnswerShown] = useState(false);
  const [team1Points, setTeam1Points] = useState(0);
  const [team2Points, setTeam2Points] = useState(0);
  const [splashVisible, setSplashVisible] = useState(true);
  const [splashFading, setSplashFading] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [winnerVisible, setWinnerVisible] = useState(false);
  const [showMovieList, setShowMovieList] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const totalQuestions = TRIVIA_DATA.reduce(
    (s, cat) => s + cat.questions.length,
    0,
  );

  // Hydrate persisted state on mount
  useEffect(() => {
    try {
      const t1n = localStorage.getItem("trivia_team1Name");
      const t2n = localStorage.getItem("trivia_team2Name");
      const t1s = localStorage.getItem("trivia_team1Score");
      const t2s = localStorage.getItem("trivia_team2Score");
      const u = localStorage.getItem("trivia_used");
      if (t1n !== null) setTeam1Name(t1n);
      if (t2n !== null) setTeam2Name(t2n);
      if (t1s !== null) setTeam1Score(Number(t1s));
      if (t2s !== null) setTeam2Score(Number(t2s));
      if (u !== null) setUsed(new Set(JSON.parse(u)));
    } catch {}
  }, []);

  // Persist on every change
  useEffect(() => {
    localStorage.setItem("trivia_team1Name", team1Name);
  }, [team1Name]);
  useEffect(() => {
    localStorage.setItem("trivia_team2Name", team2Name);
  }, [team2Name]);
  useEffect(() => {
    localStorage.setItem("trivia_team1Score", String(team1Score));
  }, [team1Score]);
  useEffect(() => {
    localStorage.setItem("trivia_team2Score", String(team2Score));
  }, [team2Score]);
  useEffect(() => {
    localStorage.setItem("trivia_used", JSON.stringify([...used]));
  }, [used]);

  function fireWinnerConfetti() {
    const colors = [
      "#ffd700",
      "#ff4500",
      "#ff69b4",
      "#00e676",
      "#00bfff",
      "#ff00ff",
    ];
    const origins = [
      { x: 0.1, angle: 75 },
      { x: 0.9, angle: 105 },
      { x: 0.3, angle: 80 },
      { x: 0.7, angle: 100 },
      { x: 0.5, angle: 90 },
      { x: 0.2, angle: 70 },
      { x: 0.8, angle: 110 },
    ];
    origins.forEach(({ x, angle }, i) => {
      setTimeout(() => {
        confetti({
          particleCount: 120,
          angle,
          spread: 55,
          origin: { x, y: 1 },
          colors,
        });
      }, i * 300);
    });
  }

  function showWinner() {
    setWinnerVisible(true);
    setTimeout(fireWinnerConfetti, 300);
  }

  // Auto-trigger winner screen when all questions are answered
  useEffect(() => {
    if (used.size >= totalQuestions && totalQuestions > 0) {
      showWinner();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [used]);

  function dismissSplash() {
    setSplashFading(true);
    setTimeout(() => setSplashVisible(false), 800);
  }

  function resetAll() {
    setTeam1Name("Team 1");
    setTeam2Name("Team 2");
    setTeam1Score(0);
    setTeam2Score(0);
    setUsed(new Set());
    [
      "trivia_team1Name",
      "trivia_team2Name",
      "trivia_team1Score",
      "trivia_team2Score",
      "trivia_used",
    ].forEach((k) => localStorage.removeItem(k));
    setSettingsOpen(false);
    setConfirmReset(false);
    setShowMovieList(false);
  }

  const currentQ = active
    ? TRIVIA_DATA[active.categoryIndex].questions[active.questionIndex]
    : null;

  const isPremiumQuestion = currentQ?.bonus === true;

  // Trigger confetti when premium question modal opens
  useEffect(() => {
    if (active && isPremiumQuestion) {
      // Two bursts from bottom corners
      confetti({
        particleCount: 120,
        angle: 75,
        spread: 55,
        origin: { x: 0, y: 1 },
        colors: ["#fbbf24", "#f59e0b", "#d97706"],
      });
      confetti({
        particleCount: 120,
        angle: 105,
        spread: 55,
        origin: { x: 1, y: 1 },
        colors: ["#fbbf24", "#f59e0b", "#d97706"],
      });
    }
  }, [active, isPremiumQuestion]);

  function openQuestion(ci: number, qi: number) {
    setActive({ categoryIndex: ci, questionIndex: qi });
    setAnswerShown(false);
    setTeam1Points(0);
    setTeam2Points(0);
  }

  function handleTeam1Points(newVal: number) {
    setTeam1Score((s) => s + (newVal - team1Points));
    setTeam1Points(newVal);
  }

  function handleTeam2Points(newVal: number) {
    setTeam2Score((s) => s + (newVal - team2Points));
    setTeam2Points(newVal);
  }

  function closeModal(markUsed = false) {
    if (
      active &&
      (markUsed || answerShown || team1Points !== 0 || team2Points !== 0)
    ) {
      setUsed(
        (prev) =>
          new Set([...prev, qKey(active.categoryIndex, active.questionIndex)]),
      );
    }
    setActive(null);
    setAnswerShown(false);
  }

  return (
    <div className="h-screen w-screen overflow-hidden bg-gray-950 text-white flex flex-col">
      {/* Scoreboard */}
      <header className="shrink-0 w-full flex items-center justify-between px-8 py-4 border-b-2 border-yellow-500 h-28">
        <TeamPanel
          name={team1Name}
          score={team1Score}
          onNameChange={setTeam1Name}
        />
        <div className="flex flex-col items-center gap-1 ">
          <button
            onClick={() => setSettingsOpen(true)}
            className="text-center text-5xl text-shadow-sm text-shadow-white font-extrabold text-yellow-400 tracking-wide uppercase hover:text-yellow-300 transition-colors cursor-pointer"
          >
            2025 Trivia
          </button>
        </div>
        <TeamPanel
          name={team2Name}
          score={team2Score}
          onNameChange={setTeam2Name}
          reverse
        />
      </header>

      {/* Board */}
      <main className="flex-1 min-h-0 p-4">
        <div className="relative h-full">
          <div
            className="relative z-10 h-full grid grid-cols-6 gap-2"
            style={{ gridTemplateRows: "auto repeat(5, 1fr)" }}
          >
            {/* Category headers */}
            {TRIVIA_DATA.map((cat, ci) => (
              <div
                key={ci}
                className="bg-gray-800 text-yellow-300 text-shadow-xs text-shadow-white text-center font-bold py-8 px-2 rounded-lg text-3xl uppercase tracking-wide flex items-center justify-center"
                style={{
                  backgroundImage:
                    cat.category === "Movie Mojado"
                      ? 'url("/mm-logo.png")'
                      : undefined,
                  backgroundSize: "contain",
                  backgroundPosition: "center",
                  backgroundRepeat: "no-repeat",
                }}
              >
                {cat.category === "Movie Mojado" ? "" : cat.category}
              </div>
            ))}

            {/* Question cells */}
            {[0, 1, 2, 3, 4].map((qi) =>
              TRIVIA_DATA.map((_, ci) => {
                const isUsed = used.has(qKey(ci, qi));
                return (
                  <button
                    key={qKey(ci, qi)}
                    onClick={() => openQuestion(ci, qi)}
                    className={`flex items-center justify-center rounded-lg text-4xl text-shadow-xs text-shadow-white font-bold transition-colors duration-150 cursor-pointer shadow-md bg-gray-600 text-yellow-400 border-2 border-transparent hover:border-yellow-400 ${
                      isUsed ? "opacity-20" : ""
                    }`}
                  >
                    {TRIVIA_DATA[ci].questions[qi].p}
                  </button>
                );
              }),
            )}
          </div>
        </div>
      </main>

      {/* Modal */}
      {active && currentQ && (
        <div
          className="fixed inset-0 bg-gray-950 mt-24 flex flex-col items-center justify-center z-50 px-4 gap-5"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          {isPremiumQuestion && (
            <p className="animate-picante -mt-8 mb-8 text-5xl font-black uppercase tracking-widest pointer-events-none select-none">
              🌶️ Pregunta Pecante 🌶️
            </p>
          )}

          {/* Outer wrapper: rainbow glow for premium, plain border for regular */}
          <div
            className={`relative rounded-2xl w-full max-w-5xl ${
              isPremiumQuestion
                ? "p-1 animate-rainbow-glow"
                : "bg-gray-900 border-2 border-yellow-400 p-10"
            }`}
          >
            {isPremiumQuestion && (
              <div className="absolute -inset-1 rounded-2xl animate-rainbow-spin" />
            )}
            <div
              className={
                isPremiumQuestion
                  ? "relative bg-gray-900 rounded-[14px] p-10 w-full shadow-2xl"
                  : ""
              }
            >
              {/* Header */}
              <div className={`flex items-center mb-8 justify-center`}>
                <span
                  className={`text-yellow-400 font-bold uppercase tracking-wide text-2xl text-shadow-white text-shadow-xs`}
                >
                  {TRIVIA_DATA[active.categoryIndex].category}{" "}
                  <span className="lowercase">for</span> {currentQ.p}
                </span>
              </div>

              {/* Question */}
              <p className="text-white text-3xl font-semibold text-center leading-snug mb-10">
                {currentQ.q}
              </p>

              {/* Answer / Answer button — identical padding keeps layout stable */}
              <div className="mb-8 flex items-center justify-center">
                {answerShown ? (
                  <p className="text-yellow-300 text-3xl font-bold text-center flex items-center justify-center bg-gray-800 border border-yellow-400 rounded-lg px-8 py-4 h-24 w-full">
                    {currentQ.a}
                  </p>
                ) : (
                  <button
                    onClick={() => setAnswerShown(true)}
                    className="w-full h-24 border border-gray-600 text-gray-600 hover:border-gray-400 hover:text-gray-400 font-bold text-xl rounded-lg px-8 py-4 transition-colors"
                  >
                    ANSWER
                  </button>
                )}
              </div>

              {/* Controls */}
              <div className="flex justify-between gap-16">
                <div className="flex flex-col gap-3">
                  <span className="text-yellow-300 font-bold text-xl text-center truncate">
                    {team1Name}
                  </span>
                  <PointsStepper
                    value={team1Points}
                    onChange={handleTeam1Points}
                    step={currentQ.p}
                  />
                </div>
                <div className="flex flex-col gap-3">
                  <span className="text-yellow-300 font-bold text-xl text-center truncate">
                    {team2Name}
                  </span>
                  <PointsStepper
                    value={team2Points}
                    onChange={handleTeam2Points}
                    step={currentQ.p}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Settings modal */}
      {settingsOpen && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setSettingsOpen(false);
              setShowMovieList(false);
            }
          }}
        >
          <div
            className={`bg-gray-900 border-2 border-yellow-400 rounded-2xl p-10 w-full ${showMovieList ? " max-w-6xl" : " max-w-lg"} shadow-2xl`}
          >
            {showMovieList ? (
              <ul className="text-yellow-200 text-2xl font-bold grid grid-cols-2 gap-3">
                {MOVIE_LIST.map((movie, i) => (
                  <li key={i}>{movie}</li>
                ))}
              </ul>
            ) : (
              <>
                <div className="flex justify-between items-center mb-8">
                  <span className="text-yellow-400 font-bold uppercase tracking-wide text-xl">
                    Settings
                  </span>
                  <button
                    onClick={() => {
                      setSettingsOpen(false);
                      setConfirmReset(false);
                    }}
                    className="text-white hover:text-yellow-400 text-3xl leading-none transition-colors"
                    aria-label="Close"
                  >
                    ×
                  </button>
                </div>
                <div className="flex flex-col gap-4">
                  {MOVIE_LIST && MOVIE_LIST.length > 0 && (
                    <button
                      onClick={() => setShowMovieList(true)}
                      className="w-full bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-white font-bold text-lg py-4 rounded-lg transition-colors"
                    >
                      Show Movie List
                    </button>
                  )}
                  {confirmReset ? (
                    <div className="flex gap-3">
                      <button
                        onClick={resetAll}
                        className="flex-1 bg-red-700 hover:bg-red-600 active:bg-red-800 text-white font-bold text-lg py-4 rounded-lg transition-colors"
                      >
                        Are You Sure?
                      </button>
                      <button
                        onClick={() => setConfirmReset(false)}
                        className="flex-1 bg-gray-700 hover:bg-gray-600 text-white font-bold text-lg py-4 rounded-lg transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmReset(true)}
                      className="w-full bg-red-700 hover:bg-red-600 active:bg-red-800 text-white font-bold text-lg py-4 rounded-lg transition-colors"
                    >
                      Reset Game
                    </button>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Winner screen */}
      {winnerVisible &&
        (() => {
          const tied = team1Score === team2Score;
          const winnerName = tied
            ? null
            : team1Score > team2Score
              ? team1Name
              : team2Name;
          return (
            <div className="fixed inset-0 bg-gray-950 z-50 flex flex-col items-center justify-center gap-8 p-8">
              <p className="text-7xl font-bold uppercase tracking-widest text-gray-400">
                {tied ? "It's a tie!" : "🏆 Winner 🏆"}
              </p>
              {tied ? (
                <p className="animate-winner-flash text-7xl font-black uppercase tracking-wide text-center">
                  {team1Name} & {team2Name}
                </p>
              ) : (
                <p className="animate-winner-flash text-9xl font-black uppercase tracking-wide text-center">
                  {winnerName}
                </p>
              )}
              <div className="flex gap-16 mt-4 text-4xl font-bold text-yellow-300">
                <span>
                  {team1Name}: {team1Score}
                </span>
                <span>
                  {team2Name}: {team2Score}
                </span>
              </div>
              <button
                onClick={() => setWinnerVisible(false)}
                className="mt-8 px-10 py-3 rounded-xl border-2 border-gray-600 text-gray-400 hover:text-white hover:border-white transition-colors text-lg"
              >
                Back to board
              </button>
            </div>
          );
        })()}

      {/* Splash screen */}
      {splashVisible && (
        <div
          onClick={dismissSplash}
          className={`fixed inset-0 z-50 cursor-pointer transition-opacity duration-700 ${splashFading ? "opacity-0" : "opacity-100"}`}
        >
          <Image
            src="/movie-mojado-16x9.png"
            alt="Movie Mojado"
            fill
            className="object-cover"
            priority
          />
        </div>
      )}
    </div>
  );
}

function PointsStepper({
  value,
  onChange,
  step,
}: {
  value: number;
  onChange: (v: number) => void;
  step: number;
}) {
  return (
    <div className="h-16 w-fit m-auto flex items-center justify-between gap-2 bg-gray-800 border border-yellow-500 rounded-lg px-3">
      <button
        onClick={() => onChange(value - step)}
        className="w-10 h-10 shrink-0 rounded-md bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-yellow-400 text-2xl font-bold flex items-center justify-center transition-colors"
      >
        −
      </button>
      <span className="text-white w-30 text-2xl font-bold tabular-nums text-center flex-1 select-none">
        {value}
      </span>
      <button
        onClick={() => onChange(value + step)}
        className="w-10 h-10 shrink-0 rounded-md bg-gray-700 hover:bg-gray-600 active:bg-gray-500 text-yellow-400 text-2xl font-bold flex items-center justify-center transition-colors"
      >
        +
      </button>
    </div>
  );
}

function TeamPanel({
  name,
  score,
  onNameChange,
  reverse = false,
}: {
  name: string;
  score: number;
  onNameChange: (v: string) => void;
  reverse?: boolean;
}) {
  return (
    <div
      className={`flex items-center gap-4 w-2/5 ${reverse ? "flex-row-reverse" : ""}`}
    >
      <input
        type="text"
        value={name}
        onChange={(e) => onNameChange(e.target.value)}
        className="bg-gray-800 w-90 border-2 border-yellow-500 rounded-lg px-3 py-3 shadow-xs shadow-white text-yellow-300 font-bold text-2xl text-center focus:outline-none focus:border-yellow-300"
        placeholder="team name"
      />
      <div className="text-5xl font-extrabold text-yellow-400 tabular-nums shrink-0 text-shadow-sm text-shadow-white">
        {score}
      </div>
    </div>
  );
}
