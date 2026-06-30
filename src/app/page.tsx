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

type LessonContent = {
  plainTitle: string;
  explanation: string;
  rule: string;
  examples: { korean: string; meaning: string; note: string }[];
  coachTip: string;
  question: {
    prompt: string;
    options: string[];
    answer: string;
    feedbackCorrect: string;
    feedbackWrong: string;
  };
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

const lessonContent: Record<number, LessonContent> = {
  1: {
    plainTitle: "韓文字母唔係背 40 個符號，而係學拼音規則",
    explanation:
      "Hangul 係一格格拼出來。每格通常有子音 + 母音，例如 가 = ㄱ + ㅏ，讀 ga。先識拆格，你之後見新字都唔會咁驚。",
    rule: "先讀左邊或上面嘅子音，再讀右邊或下面嘅母音。",
    examples: [
      { korean: "가", meaning: "ga", note: "ㄱ + ㅏ" },
      { korean: "나", meaning: "na", note: "ㄴ + ㅏ" },
      { korean: "마", meaning: "ma", note: "ㅁ + ㅏ" },
    ],
    coachTip: "今日唔使急住背晒。你先做到見到 가/나/마 識拆，就已經係有效進步。",
    question: {
      prompt: "가 係由邊兩個部分組成？",
      options: ["ㄱ + ㅏ", "ㄴ + ㅏ", "ㅁ + ㅏ"],
      answer: "ㄱ + ㅏ",
      feedbackCorrect: "啱。你已經識拆 Hangul 音節格。",
      feedbackWrong: "未啱。가 左邊係 ㄱ，右邊係 ㅏ，所以係 ㄱ + ㅏ。",
    },
  },
  2: {
    plainTitle: "打招呼先記兩句：你好，同多謝",
    explanation:
      "初學唔需要一次過背好多句。TOPIK I 同日常最常見係 안녕하세요（你好）同 감사합니다（多謝）。先記聲音同場合。",
    rule: "見人、入店、開始對話，可以用 안녕하세요。收到幫助，用 감사합니다。",
    examples: [
      { korean: "안녕하세요.", meaning: "你好。", note: "安全、禮貌、最常用" },
      { korean: "감사합니다.", meaning: "多謝。", note: "正式少少，但初學最穩陣" },
      { korean: "네, 감사합니다.", meaning: "係，多謝。", note: "네 = yes" },
    ],
    coachTip: "你唔係要講到好似韓國人，第一步係敢開口講一句完整禮貌句。",
    question: {
      prompt: "入餐廳見到店員，最自然講邊句？",
      options: ["안녕하세요.", "저는 책입니다.", "사과가 있어요."],
      answer: "안녕하세요.",
      feedbackCorrect: "啱。見人打招呼，用 안녕하세요 好自然。",
      feedbackWrong: "未啱。入店見人先打招呼，應該用 안녕하세요。",
    },
  },
  3: {
    plainTitle: "은/는：講「至於呢樣嘢」",
    explanation:
      "은/는 唔好硬背做 subject。你可以先理解成「至於 A 呢」。當你想介紹自己、講一個話題，就常用 은/는。",
    rule: "有尾音用 은，無尾音用 는。저 + 는 = 저는；책 + 은 = 책은。",
    examples: [
      { korean: "저는 학생입니다.", meaning: "我係學生。", note: "저 無尾音，所以用 는" },
      { korean: "책은 있어요.", meaning: "書係有嘅。", note: "책 有尾音，所以用 은" },
      { korean: "오늘은 바빠요.", meaning: "今日忙。", note: "오늘 有尾音，所以用 은" },
    ],
    coachTip: "如果你成日亂用 은/는，先問自己：我係咪想開一個話題？係，就好可能用佢。",
    question: {
      prompt: "揀最自然句子：",
      options: ["저는 홍콩 사람입니다.", "저를 홍콩 사람입니다.", "저가 홍콩 사람입니다."],
      answer: "저는 홍콩 사람입니다.",
      feedbackCorrect: "啱。介紹自己時，用 저는 好自然。",
      feedbackWrong: "未啱。介紹自己係開話題，用 저는。唔係用 저를。",
    },
  },
  4: {
    plainTitle: "이/가：講「邊個做事 / 邊樣存在」",
    explanation:
      "이/가 用來指出主角，尤其係「有/冇」、「邊個係」、「新出現嘅資訊」。初學先記住：있어요 前面好多時用 이/가。",
    rule: "有尾音用 이，無尾音用 가。책 + 이 = 책이；사과 + 가 = 사과가。",
    examples: [
      { korean: "책이 있어요.", meaning: "有書。", note: "책 有尾音，所以用 이" },
      { korean: "사과가 있어요.", meaning: "有蘋果。", note: "사과 無尾音，所以用 가" },
      { korean: "누가 왔어요?", meaning: "邊個嚟咗？", note: "누구 + 가 變 누가" },
    ],
    coachTip: "見到 있어요/없어요，先諗 이/가。呢個 shortcut 對 TOPIK I 好有用。",
    question: {
      prompt: "填空：사과__ 있어요.",
      options: ["가", "는", "를"],
      answer: "가",
      feedbackCorrect: "啱。사과 無尾音，所以用 가。",
      feedbackWrong: "未啱。있어요 前面常用 이/가；사과 無尾音，所以係 사과가。",
    },
  },
  5: {
    plainTitle: "TOPIK 詞彙先學高頻生活字",
    explanation:
      "TOPIK I 最初唔係背深字，而係日常名詞同動詞：學校、人、書、食、去、有。你要識讀、識意思、識放入短句。",
    rule: "每個新字都配一個短句，唔好只背單字。",
    examples: [
      { korean: "학교", meaning: "學校", note: "학교에 가요 = 去學校" },
      { korean: "책", meaning: "書", note: "책이 있어요 = 有書" },
      { korean: "먹어요", meaning: "食", note: "밥을 먹어요 = 食飯" },
    ],
    coachTip: "你記唔實係正常。每次只要將一個字放入一句，就比死背有效。",
    question: {
      prompt: "책 嘅意思係？",
      options: ["書", "學校", "飯"],
      answer: "書",
      feedbackCorrect: "啱。책 = 書。",
      feedbackWrong: "未啱。책 係書；學校係 학교。",
    },
  },
  6: {
    plainTitle: "閱讀唔係逐隻字譯，而係先捉關鍵字",
    explanation:
      "TOPIK I 閱讀常見短公告、短訊息。你唔使每隻字都識，先搵時間、地方、人物、動作。",
    rule: "先圈名詞，再睇句尾動詞，最後先估整句意思。",
    examples: [
      { korean: "오늘 학교에 가요.", meaning: "今日去學校。", note: "오늘 + 학교 + 가요" },
      { korean: "식당에 사람이 많아요.", meaning: "餐廳人多。", note: "식당 + 사람 + 많아요" },
      { korean: "내일 시험이 있어요.", meaning: "聽日有考試。", note: "내일 + 시험 + 있어요" },
    ],
    coachTip: "閱讀卡住時，唔好停喺第一個唔識嘅字。先搵你識嘅關鍵字。",
    question: {
      prompt: "내일 시험이 있어요. 主要意思係？",
      options: ["聽日有考試", "今日去學校", "餐廳人多"],
      answer: "聽日有考試",
      feedbackCorrect: "啱。내일 = 聽日，시험 = 考試，있어요 = 有。",
      feedbackWrong: "未啱。내일 係聽日，시험 係考試，所以係聽日有考試。",
    },
  },
};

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
    setSelectedAnswer("");
    setFeedback("先睇教學，再做一條小練習。我會按你揀錯嘅位解釋。");
    setPage("mission-detail");
  }

  function submitPractice() {
    const content = lessonContent[selectedMission.id];
    const correct = selectedAnswer === content.question.answer;
    setFeedback(correct ? content.question.feedbackCorrect : content.question.feedbackWrong);

    if (!correct && selectedAnswer) {
      setMistakes((current) => [
        {
          wrong: selectedAnswer,
          corrected: content.question.answer,
          grammar: selectedMission.title,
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
              mission={selectedMission}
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
  const content = lessonContent[mission.id];

  return (
    <div className="space-y-4">
      <Header title={mission.title} subtitle={mission.focus} />
      <Panel title="今日先學，再做題">
        <div className="grid gap-3 md:grid-cols-5">
          {mission.parts.map((part, index) => (
            <div key={part} className="rounded-lg border border-slate-200 p-3">
              <span className="grid h-8 w-8 place-items-center rounded-md bg-[#f5c65b] text-sm font-bold">
                {index + 1}
              </span>
              <p className="mt-3 font-semibold">{part}</p>
              <p className="mt-1 text-sm text-slate-500">
                {index < 2 ? "先理解規則同例句。" : "之後先練習同測驗。"}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[1fr_0.8fr]">
          <div className="rounded-lg bg-[#f7f3ee] p-4">
            <p className="text-sm font-bold text-[#1d5f4f]">Learn</p>
            <h3 className="mt-2 text-xl font-black">{content.plainTitle}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-700">{content.explanation}</p>
            <div className="mt-4 rounded-md bg-white p-3">
              <p className="text-xs font-bold uppercase text-slate-500">Rule to remember</p>
              <p className="mt-1 text-sm font-semibold leading-6">{content.rule}</p>
            </div>
          </div>

          <div className="rounded-lg border border-[#f5c65b] bg-white p-4">
            <p className="text-sm font-bold text-[#1d5f4f]">Coach Bomi</p>
            <p className="mt-2 text-sm leading-7 text-slate-700">{content.coachTip}</p>
          </div>
        </div>

        <div className="mt-4 rounded-lg border border-slate-200 p-4">
          <p className="font-bold">Examples</p>
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {content.examples.map((example) => (
              <div key={example.korean} className="rounded-lg bg-slate-50 p-3">
                <p className="text-2xl font-black">{example.korean}</p>
                <p className="mt-2 text-sm font-semibold">{example.meaning}</p>
                <p className="mt-1 text-sm text-slate-500">{example.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={() => setPage("missions")}
            className="rounded-md border border-slate-300 px-5 py-3 text-sm font-bold text-slate-700"
          >
            Back to missions
          </button>
          <button
            onClick={() => setPage("practice")}
            className="rounded-md bg-[#19324a] px-5 py-3 text-sm font-bold text-white"
          >
            I understand, start practice
          </button>
        </div>
      </Panel>
    </div>
  );
}

function Practice({
  mission,
  selectedAnswer,
  setSelectedAnswer,
  feedback,
  submitPractice,
}: {
  mission: Mission;
  selectedAnswer: string;
  setSelectedAnswer: (answer: string) => void;
  feedback: string;
  submitPractice: () => void;
}) {
  const content = lessonContent[mission.id];

  return (
    <div className="space-y-4">
      <Header title={`${mission.title} practice`} subtitle="先做一題，錯咗會即時解釋" />
      <Panel title="Before you answer">
        <div className="rounded-lg bg-[#f7f3ee] p-4">
          <p className="text-sm font-bold text-[#1d5f4f]">Quick review</p>
          <p className="mt-2 text-sm leading-7 text-slate-700">{content.rule}</p>
        </div>
      </Panel>
      <Panel title="Practice question">
        <p className="font-semibold">{content.question.prompt}</p>
        <div className="mt-4 space-y-2">
          {content.question.options.map((option) => (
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
      <Panel title="What comes next">
        <div className="grid gap-3 md:grid-cols-2">
          {["Fill in the blank", "Sentence translation", "Listening placeholder", "AI roleplay"].map(
            (type) => (
              <div key={type} className="rounded-lg border border-slate-200 p-3">
                <p className="font-semibold">{type}</p>
                <p className="mt-1 text-sm text-slate-500">
                  下一版會跟住同一個 lesson 出題，唔會跳去無關內容。
                </p>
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
