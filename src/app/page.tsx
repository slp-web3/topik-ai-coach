"use client";

import { useMemo, useState } from "react";

type Page =
  | "landing"
  | "dashboard"
  | "goal"
  | "missions"
  | "mission-detail"
  | "practice"
  | "mistakes"
  | "mock-test";

type Goal = {
  certificate: "TOPIK Level 1" | "TOPIK Level 2";
  examDate: string;
  weeklyDays: number;
  dailyMinutes: number;
  currentLevel: string;
};

type Mission = {
  id: number;
  title: string;
  category: "Grammar" | "Vocabulary" | "Listening" | "Reading" | "Speaking";
  progress: number;
  level: string;
  focus: string;
  parts: string[];
};

type Mistake = {
  wrong: string;
  corrected: string;
  grammar: string;
  count: number;
  lastPracticed: string;
};

const missions: Mission[] = [
  {
    id: 1,
    title: "Hangul basics",
    category: "Vocabulary",
    progress: 100,
    level: "Starter",
    focus: "Read simple syllables and sound blocks.",
    parts: ["Learn", "Examples", "Practice", "AI Roleplay", "TOPIK-style quiz"],
  },
  {
    id: 2,
    title: "Basic greetings",
    category: "Speaking",
    progress: 75,
    level: "Level 1",
    focus: "Use polite greetings in short daily situations.",
    parts: ["Learn", "Examples", "Practice", "AI Roleplay", "TOPIK-style quiz"],
  },
  {
    id: 3,
    title: "은/는 topic marker",
    category: "Grammar",
    progress: 45,
    level: "Level 1",
    focus: "Mark the topic of a sentence clearly.",
    parts: ["Learn", "Examples", "Practice", "AI Roleplay", "TOPIK-style quiz"],
  },
  {
    id: 4,
    title: "이/가 subject marker",
    category: "Grammar",
    progress: 20,
    level: "Level 1",
    focus: "Choose the right subject marker after final consonants.",
    parts: ["Learn", "Examples", "Practice", "AI Roleplay", "TOPIK-style quiz"],
  },
  {
    id: 5,
    title: "TOPIK I vocabulary set 1",
    category: "Vocabulary",
    progress: 35,
    level: "Level 1-2",
    focus: "Memorize high-frequency nouns and verbs.",
    parts: ["Learn", "Examples", "Practice", "AI Roleplay", "TOPIK-style quiz"],
  },
  {
    id: 6,
    title: "TOPIK I reading practice",
    category: "Reading",
    progress: 10,
    level: "Level 2",
    focus: "Scan short notices and pick the main meaning.",
    parts: ["Learn", "Examples", "Practice", "AI Roleplay", "TOPIK-style quiz"],
  },
];

const initialMistakes: Mistake[] = [
  {
    wrong: "저는 학생이 입니다.",
    corrected: "저는 학생입니다.",
    grammar: "이다 form",
    count: 2,
    lastPracticed: "2026-06-29",
  },
  {
    wrong: "책은 있어요?",
    corrected: "책이 있어요?",
    grammar: "이/가 subject marker",
    count: 3,
    lastPracticed: "2026-06-30",
  },
];

const quizQuestions = [
  {
    prompt: "Choose the natural sentence.",
    options: ["저는 홍콩 사람입니다.", "저를 홍콩 사람입니다.", "저가 홍콩 사람입니다."],
    answer: "저는 홍콩 사람입니다.",
  },
  {
    prompt: "Fill in the blank: 사과__ 있어요.",
    options: ["가", "는", "를"],
    answer: "가",
  },
  {
    prompt: "Translate: I am a student.",
    options: ["저는 학생입니다.", "저는 선생님입니다.", "저는 학교입니다."],
    answer: "저는 학생입니다.",
  },
];

const navItems: { page: Page; label: string }[] = [
  { page: "landing", label: "Home" },
  { page: "dashboard", label: "Dashboard" },
  { page: "goal", label: "Goal Setup" },
  { page: "missions", label: "Missions" },
  { page: "practice", label: "Practice" },
  { page: "mistakes", label: "Mistakes" },
  { page: "mock-test", label: "Mock Test" },
];

export default function Home() {
  const [page, setPage] = useState<Page>("landing");
  const [selectedMission, setSelectedMission] = useState<Mission>(missions[2]);
  const [goal, setGoal] = useState<Goal>({
    certificate: "TOPIK Level 1",
    examDate: "2026-09-20",
    weeklyDays: 5,
    dailyMinutes: 30,
    currentLevel: "I know Hangul, but grammar is weak",
  });
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [feedback, setFeedback] = useState("Pick an answer and I will give short feedback.");
  const [mistakes, setMistakes] = useState<Mistake[]>(initialMistakes);
  const [mockAnswers, setMockAnswers] = useState<Record<number, string>>({});
  const [mockSubmitted, setMockSubmitted] = useState(false);

  const countdown = useMemo(() => {
    const today = new Date("2026-06-30T00:00:00");
    const exam = new Date(`${goal.examDate}T00:00:00`);
    return Math.max(0, Math.ceil((exam.getTime() - today.getTime()) / 86400000));
  }, [goal.examDate]);

  const overallProgress = Math.round(
    missions.reduce((sum, mission) => sum + mission.progress, 0) / missions.length,
  );

  const mockScore = quizQuestions.reduce(
    (score, question, index) => score + (mockAnswers[index] === question.answer ? 1 : 0),
    0,
  );

  function openMission(mission: Mission) {
    setSelectedMission(mission);
    setPage("mission-detail");
  }

  function submitPractice() {
    const correct = selectedAnswer === quizQuestions[0].answer;
    setFeedback(
      correct
        ? "Correct. You used 은/는 to introduce the topic naturally."
        : "Review 은/는. Use it when you introduce what the sentence is about.",
    );

    if (!correct && selectedAnswer) {
      setMistakes((current) => [
        {
          wrong: selectedAnswer,
          corrected: quizQuestions[0].answer,
          grammar: "은/는 topic marker",
          count: 1,
          lastPracticed: "2026-06-30",
        },
        ...current,
      ]);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f3ee] text-slate-900">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-4 lg:flex-row">
        <aside className="lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:w-56">
          <div className="flex h-full flex-col justify-between rounded-lg border border-slate-200 bg-white p-3 shadow-sm">
            <div>
              <button
                onClick={() => setPage("landing")}
                className="mb-4 flex w-full items-center gap-3 rounded-md bg-[#19324a] px-3 py-3 text-left text-white"
              >
                <span className="grid h-9 w-9 place-items-center rounded-md bg-[#f5c65b] text-lg text-slate-950">
                  코
                </span>
                <span>
                  <span className="block text-sm font-bold">TOPIK AI Coach</span>
                  <span className="block text-xs text-slate-200">MVP Prototype</span>
                </span>
              </button>
              <nav className="space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.page}
                    onClick={() => setPage(item.page)}
                    className={`w-full rounded-md px-3 py-2 text-left text-sm font-medium transition ${
                      page === item.page
                        ? "bg-[#f5c65b] text-slate-950"
                        : "text-slate-600 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
            <div className="rounded-md bg-[#e8f3ec] p-3 text-sm">
              <p className="font-semibold text-[#1d5f4f]">Current goal</p>
              <p className="mt-1 text-slate-700">{goal.certificate}</p>
              <p className="text-slate-500">{countdown} days left</p>
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          {page === "landing" && (
            <LandingPage setPage={setPage} overallProgress={overallProgress} />
          )}
          {page === "dashboard" && (
            <Dashboard
              goal={goal}
              countdown={countdown}
              overallProgress={overallProgress}
              openMission={openMission}
            />
          )}
          {page === "goal" && <GoalSetup goal={goal} setGoal={setGoal} setPage={setPage} />}
          {page === "missions" && <MissionList openMission={openMission} />}
          {page === "mission-detail" && (
            <MissionDetail mission={selectedMission} setPage={setPage} />
          )}
          {page === "practice" && (
            <Practice
              selectedAnswer={selectedAnswer}
              setSelectedAnswer={setSelectedAnswer}
              feedback={feedback}
              submitPractice={submitPractice}
            />
          )}
          {page === "mistakes" && <MistakeNotebook mistakes={mistakes} />}
          {page === "mock-test" && (
            <MockTest
              answers={mockAnswers}
              setAnswers={setMockAnswers}
              submitted={mockSubmitted}
              setSubmitted={setMockSubmitted}
              score={mockScore}
            />
          )}
        </section>

        <CoachPanel
          page={page}
          mistakes={mistakes.length}
          setPage={setPage}
          recommendedMission={missions[3].title}
        />
      </div>
    </main>
  );
}

function LandingPage({
  setPage,
  overallProgress,
}: {
  setPage: (page: Page) => void;
  overallProgress: number;
}) {
  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
      <section className="grid gap-8 bg-[#19324a] px-6 py-10 text-white md:grid-cols-[1.2fr_0.8fr] md:px-10">
        <div>
          <p className="text-sm font-semibold text-[#f5c65b]">Goal-driven Korean learning</p>
          <h1 className="mt-3 max-w-2xl text-4xl font-black leading-tight md:text-6xl">
            TOPIK AI Coach
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-200">
            A mission-based Korean learning prototype for TOPIK I Level 1-2. Set a target,
            follow daily missions, practice mistakes, and get coach feedback.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button
              onClick={() => setPage("goal")}
              className="rounded-md bg-[#f5c65b] px-5 py-3 text-sm font-bold text-slate-950"
            >
              Set my TOPIK goal
            </button>
            <button
              onClick={() => setPage("dashboard")}
              className="rounded-md border border-white/30 px-5 py-3 text-sm font-bold text-white"
            >
              View dashboard
            </button>
          </div>
        </div>
        <div className="flex items-end">
          <div className="w-full rounded-lg bg-white p-5 text-slate-900">
            <div className="flex items-center gap-4">
              <div className="grid h-20 w-20 place-items-center rounded-lg bg-[#f8d7da] text-4xl">
                봇
              </div>
              <div>
                <p className="font-bold">Coach Bomi</p>
                <p className="text-sm text-slate-600">Daily mission guide</p>
              </div>
            </div>
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm font-semibold">
                <span>Prototype progress</span>
                <span>{overallProgress}%</span>
              </div>
              <Progress value={overallProgress} />
            </div>
          </div>
        </div>
      </section>
      <section className="grid gap-4 px-6 py-6 md:grid-cols-4 md:px-10">
        {["Mission Clear", "Grammar Beginner", "Vocabulary Starter", "7 Day Streak"].map(
          (badge) => (
            <div key={badge} className="rounded-lg border border-slate-200 p-4">
              <p className="text-sm font-bold">{badge}</p>
              <p className="mt-1 text-sm text-slate-500">Badge ready for MVP tracking.</p>
            </div>
          ),
        )}
      </section>
    </div>
  );
}

function Dashboard({
  goal,
  countdown,
  overallProgress,
  openMission,
}: {
  goal: Goal;
  countdown: number;
  overallProgress: number;
  openMission: (mission: Mission) => void;
}) {
  return (
    <div className="space-y-4">
      <Header title="Dashboard" subtitle="Your TOPIK plan for today" />
      <div className="grid gap-4 md:grid-cols-4">
        <Metric label="Target" value={goal.certificate} />
        <Metric label="Countdown" value={`${countdown} days`} />
        <Metric label="Study time" value={`${goal.dailyMinutes} min/day`} />
        <Metric label="Streak" value="7 days" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <Panel title="Progress">
          <ProgressRow label="Overall" value={overallProgress} />
          <ProgressRow label="Grammar" value={42} />
          <ProgressRow label="Vocabulary" value={58} />
          <ProgressRow label="Listening" value={18} />
          <ProgressRow label="Reading" value={24} />
        </Panel>
        <Panel title="Today's missions">
          <div className="space-y-3">
            {missions.slice(1, 4).map((mission) => (
              <button
                key={mission.id}
                onClick={() => openMission(mission)}
                className="w-full rounded-lg border border-slate-200 p-3 text-left hover:border-[#f5c65b]"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-semibold">{mission.title}</p>
                  <span className="rounded-md bg-slate-100 px-2 py-1 text-xs">{mission.category}</span>
                </div>
                <p className="mt-1 text-sm text-slate-500">{mission.focus}</p>
              </button>
            ))}
          </div>
        </Panel>
      </div>
    </div>
  );
}

function GoalSetup({
  goal,
  setGoal,
  setPage,
}: {
  goal: Goal;
  setGoal: (goal: Goal) => void;
  setPage: (page: Page) => void;
}) {
  return (
    <div className="space-y-4">
      <Header title="Goal setup" subtitle="Choose a realistic certificate plan" />
      <Panel title="TOPIK target">
        <div className="grid gap-4 md:grid-cols-2">
          {(["TOPIK Level 1", "TOPIK Level 2"] as const).map((certificate) => (
            <button
              key={certificate}
              onClick={() => setGoal({ ...goal, certificate })}
              className={`rounded-lg border p-4 text-left ${
                goal.certificate === certificate
                  ? "border-[#1d5f4f] bg-[#e8f3ec]"
                  : "border-slate-200"
              }`}
            >
              <p className="font-bold">{certificate}</p>
              <p className="mt-1 text-sm text-slate-500">
                {certificate.endsWith("1")
                  ? "For basic greetings, Hangul, and simple sentences."
                  : "For daily topics, reading notices, and stronger grammar."}
              </p>
            </button>
          ))}
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <Field label="Exam date">
            <input
              type="date"
              value={goal.examDate}
              onChange={(event) => setGoal({ ...goal, examDate: event.target.value })}
              className="input"
            />
          </Field>
          <Field label="Weekly study days">
            <input
              type="number"
              min={1}
              max={7}
              value={goal.weeklyDays}
              onChange={(event) => setGoal({ ...goal, weeklyDays: Number(event.target.value) })}
              className="input"
            />
          </Field>
          <Field label="Daily study time">
            <input
              type="range"
              min={10}
              max={90}
              step={5}
              value={goal.dailyMinutes}
              onChange={(event) => setGoal({ ...goal, dailyMinutes: Number(event.target.value) })}
              className="w-full accent-[#1d5f4f]"
            />
            <p className="mt-2 text-sm font-semibold">{goal.dailyMinutes} minutes</p>
          </Field>
          <Field label="Current Korean level">
            <textarea
              value={goal.currentLevel}
              onChange={(event) => setGoal({ ...goal, currentLevel: event.target.value })}
              className="input min-h-24"
            />
          </Field>
        </div>
        <button
          onClick={() => setPage("dashboard")}
          className="mt-5 rounded-md bg-[#19324a] px-5 py-3 text-sm font-bold text-white"
        >
          Create learning plan
        </button>
      </Panel>
    </div>
  );
}

function MissionList({ openMission }: { openMission: (mission: Mission) => void }) {
  return (
    <div className="space-y-4">
      <Header title="Mission list" subtitle="Complete each mission in five parts" />
      <div className="grid gap-4 md:grid-cols-2">
        {missions.map((mission) => (
          <button
            key={mission.id}
            onClick={() => openMission(mission)}
            className="rounded-lg border border-slate-200 bg-white p-4 text-left shadow-sm hover:border-[#f5c65b]"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-lg font-bold">{mission.title}</p>
                <p className="mt-1 text-sm text-slate-500">{mission.focus}</p>
              </div>
              <span className="rounded-md bg-[#e8f3ec] px-2 py-1 text-xs font-semibold text-[#1d5f4f]">
                {mission.level}
              </span>
            </div>
            <div className="mt-4">
              <Progress value={mission.progress} />
              <p className="mt-2 text-sm text-slate-500">{mission.progress}% complete</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

function MissionDetail({ mission, setPage }: { mission: Mission; setPage: (page: Page) => void }) {
  return (
    <div className="space-y-4">
      <Header title={mission.title} subtitle={mission.focus} />
      <Panel title="Mission path">
        <div className="grid gap-3 md:grid-cols-5">
          {mission.parts.map((part, index) => (
            <div key={part} className="rounded-lg border border-slate-200 p-3">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-[#f5c65b] text-sm font-bold">
                {index + 1}
              </span>
              <p className="mt-3 font-semibold">{part}</p>
              <p className="mt-1 text-sm text-slate-500">
                {index < 2 ? "Learn with short examples." : "Try it and get feedback."}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-lg bg-slate-50 p-4">
          <p className="font-bold">Mini lesson</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">
            은/는 introduces the topic. Example: 저는 학생입니다 means &quot;As for me, I am a
            student.&quot; Keep the sentence simple before adding more grammar.
          </p>
        </div>
        <button
          onClick={() => setPage("practice")}
          className="mt-5 rounded-md bg-[#19324a] px-5 py-3 text-sm font-bold text-white"
        >
          Start practice
        </button>
      </Panel>
    </div>
  );
}

function Practice({
  selectedAnswer,
  setSelectedAnswer,
  feedback,
  submitPractice,
}: {
  selectedAnswer: string;
  setSelectedAnswer: (answer: string) => void;
  feedback: string;
  submitPractice: () => void;
}) {
  return (
    <div className="space-y-4">
      <Header title="Practice" subtitle="Multiple choice, blank fill, translation, roleplay" />
      <Panel title="TOPIK-style quiz">
        <p className="font-semibold">{quizQuestions[0].prompt}</p>
        <div className="mt-4 space-y-2">
          {quizQuestions[0].options.map((option) => (
            <button
              key={option}
              onClick={() => setSelectedAnswer(option)}
              className={`w-full rounded-lg border p-3 text-left ${
                selectedAnswer === option ? "border-[#1d5f4f] bg-[#e8f3ec]" : "border-slate-200"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <button
          onClick={submitPractice}
          className="mt-4 rounded-md bg-[#19324a] px-5 py-3 text-sm font-bold text-white"
        >
          Check answer
        </button>
      </Panel>
      <Panel title="Other MVP practice blocks">
        <div className="grid gap-3 md:grid-cols-2">
          {["Fill in the blank", "Sentence translation", "Listening placeholder", "AI roleplay"].map(
            (type) => (
              <div key={type} className="rounded-lg border border-slate-200 p-3">
                <p className="font-semibold">{type}</p>
                <p className="mt-1 text-sm text-slate-500">Clickable placeholder for the MVP flow.</p>
              </div>
            ),
          )}
        </div>
      </Panel>
      <Panel title="Coach feedback">
        <p className="text-sm leading-6 text-slate-600">{feedback}</p>
      </Panel>
    </div>
  );
}

function MistakeNotebook({ mistakes }: { mistakes: Mistake[] }) {
  return (
    <div className="space-y-4">
      <Header title="Mistake notebook" subtitle="Repeated mistakes are saved for review" />
      <div className="space-y-3">
        {mistakes.map((mistake, index) => (
          <div key={`${mistake.wrong}-${index}`} className="rounded-lg border border-slate-200 bg-white p-4">
            <div className="grid gap-3 md:grid-cols-[1fr_1fr_0.6fr]">
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">Wrong sentence</p>
                <p className="mt-1 font-semibold text-rose-700">{mistake.wrong}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">Corrected sentence</p>
                <p className="mt-1 font-semibold text-[#1d5f4f]">{mistake.corrected}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-500">Count</p>
                <p className="mt-1 font-semibold">{mistake.count} times</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Grammar: {mistake.grammar} · Last practiced: {mistake.lastPracticed}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MockTest({
  answers,
  setAnswers,
  submitted,
  setSubmitted,
  score,
}: {
  answers: Record<number, string>;
  setAnswers: (answers: Record<number, string>) => void;
  submitted: boolean;
  setSubmitted: (submitted: boolean) => void;
  score: number;
}) {
  return (
    <div className="space-y-4">
      <Header title="Mock test" subtitle="Simple TOPIK I test with mock scoring" />
      <Panel title="Questions">
        <div className="space-y-5">
          {quizQuestions.map((question, index) => (
            <div key={question.prompt} className="rounded-lg border border-slate-200 p-4">
              <p className="font-semibold">
                {index + 1}. {question.prompt}
              </p>
              <div className="mt-3 grid gap-2">
                {question.options.map((option) => (
                  <button
                    key={option}
                    onClick={() => setAnswers({ ...answers, [index]: option })}
                    className={`rounded-lg border p-3 text-left ${
                      answers[index] === option
                        ? "border-[#1d5f4f] bg-[#e8f3ec]"
                        : "border-slate-200"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div className="rounded-lg border border-dashed border-slate-300 p-4">
            <p className="font-semibold">Listening placeholder</p>
            <p className="mt-1 text-sm text-slate-500">
              Audio will be added later. For MVP, this uses text-only questions.
            </p>
          </div>
        </div>
        <button
          onClick={() => setSubmitted(true)}
          className="mt-5 rounded-md bg-[#19324a] px-5 py-3 text-sm font-bold text-white"
        >
          Submit mock test
        </button>
      </Panel>
      {submitted && (
        <Panel title="Result">
          <div className="grid gap-4 md:grid-cols-4">
            <Metric label="Score" value={`${score}/${quizQuestions.length}`} />
            <Metric label="Estimated level" value={score >= 2 ? "TOPIK I L1" : "Needs review"} />
            <Metric label="Weak area" value="Particles" />
            <Metric label="Next mission" value="이/가 subject marker" />
          </div>
        </Panel>
      )}
    </div>
  );
}

function CoachPanel({
  page,
  mistakes,
  setPage,
  recommendedMission,
}: {
  page: Page;
  mistakes: number;
  setPage: (page: Page) => void;
  recommendedMission: string;
}) {
  const message =
    page === "practice"
      ? "Keep answers short. Accuracy first, speed later."
      : page === "mistakes"
        ? "I see repeated particle mistakes. Review 은/는 and 이/가 next."
        : "Today, finish one grammar mission and one vocabulary review.";

  return (
    <aside className="lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:w-72">
      <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="grid h-16 w-16 place-items-center rounded-lg bg-[#f8d7da] text-3xl">
            봄
          </div>
          <div>
            <p className="font-bold">Coach Bomi</p>
            <p className="text-sm text-slate-500">Friendly AI coach</p>
          </div>
        </div>
        <div className="mt-4 rounded-lg bg-[#f7f3ee] p-3">
          <p className="text-sm leading-6 text-slate-700">{message}</p>
        </div>
        <div className="mt-4 space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-500">Tracked mistakes</span>
            <span className="font-bold">{mistakes}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-500">Review next</span>
            <span className="max-w-32 text-right font-bold">{recommendedMission}</span>
          </div>
        </div>
        <button
          onClick={() => setPage("practice")}
          className="mt-4 w-full rounded-md bg-[#1d5f4f] px-4 py-3 text-sm font-bold text-white"
        >
          Start quick practice
        </button>
      </div>
    </aside>
  );
}

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-semibold text-[#1d5f4f]">TOPIK I Level 1-2</p>
      <h2 className="mt-1 text-3xl font-black">{title}</h2>
      <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
    </div>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <h3 className="mb-4 text-lg font-bold">{title}</h3>
      {children}
    </section>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-2 text-xl font-black">{value}</p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold">{label}</span>
      {children}
    </label>
  );
}

function ProgressRow({ label, value }: { label: string; value: number }) {
  return (
    <div className="mb-4 last:mb-0">
      <div className="mb-2 flex justify-between text-sm font-semibold">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <Progress value={value} />
    </div>
  );
}

function Progress({ value }: { value: number }) {
  return (
    <div className="h-3 overflow-hidden rounded-full bg-slate-100">
      <div
        className="h-full rounded-full bg-[#f5c65b]"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  );
}
