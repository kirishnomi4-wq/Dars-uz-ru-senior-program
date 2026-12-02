
// ============================================================
//  Muqova va ildiz. 20 ekran; 15–16 (AI) — Gemini natijasi kelguncha «kutilmoqda» ekrani (darsga chiqmaydi).
// ============================================================
function Cover({ onStart, resume }) {
  return (
    <div className="mk-cover"><div className="card n1-cv">
      <div className="tx">
        <p className="mk-eyebrow">{t(EYEBROW, 'Курс для менторов · Продуктовый менеджмент')}</p>
        <h1>{t(LESSON_TITLE, 'Работа PM: от цели к продукту')}</h1>
        <p className="af">{t('Bu darsdan keyin siz', 'После этого урока вы')}</p>
        <ul className="ok">
          {t(["katta maqsadni qavatma-qavat sonlar orqali kichik mahsulotlargacha tushirasiz", "har vidjetning yo'lini daraxt bo'ylab tepagacha o'qiysiz va birinchi ishni sondan boshlaysiz", "PM ishini — nima va nega — va gipoteza → tajriba → xulosa siklini o'quvchilarga tushuntira olasiz"],
            ['раскладываете большую цель через числа по этажам до маленьких продуктов', 'читаете путь каждого виджета по дереву до вершины и начинаете с числа', 'можете объяснить ученикам работу PM — что и зачем — и цикл гипотеза → эксперимент → выводы']).map((x) => <li key={x}>{x}</li>)}
        </ul>
        <p className="meta">{t("Ovozli dars · taxminan 1 soat · Kerak: GitHub'dagi mahsulot kartangiz (mahsulot.md)", 'Урок со звуком · около 1 часа · Нужно: ваша карточка продукта на GitHub (mahsulot.md)')}</p>
        <CoverStart onStart={onStart} resume={resume} />
      </div>
      <div className="pic" style={{ display: 'flex', alignItems: 'center' }}><div style={{ width: '100%' }}><Tree path={['qiz', 'dars', 'oy', 'top']} leafOk={[LEAVES().qiz[2]]} max={0.62} /></div></div>
    </div></div>
  );
}
const SCREENS = [Screen1, Screen2, Screen3, Screen4, Screen5, Screen6, Screen7, Screen8, Screen9, Screen10, Screen11, Screen12, Screen13, Screen14, Screen15, Screen16, Screen17, Screen18, Screen19, Screen20];
const PRACTICE_IDX = [SCREENS.indexOf(Screen7), SCREENS.indexOf(Screen14), SCREENS.indexOf(Screen17)]; // M60: havola bo'yicha
export default function PmIshiMentorLesson({ studentName, lang = 'uz', onFinished, startAt }) {
  setLang(lang);
  useCss();
  useCssN1();
  useCssPmx();
  useCssPms();
  useCssPm2Base();
  useCssTr();
  const total = SCREENS.length;
  const [started, setStarted] = useState(startAt != null);
  const [idx, setIdx] = useState(Math.min(Math.max(0, startAt || 0), total - 1));
  const [answers, setAnswers] = useState({});
  const [returnTo, setReturnTo] = useState(null);
  const [seen, setSeen] = useState({});
  const [rev, setRev] = useState(0);
  const [mode, setMode] = useState('live');
  const sv = useMentorSave({ id: LESSON_ID, total, startAt, started, idx, answers, seen, setIdx, setAnswers, setSeen, setStarted });
  const startTime = useRef(Date.now());
  const finished = useRef(false);
  const onAnswer = useCallback((payload) => setAnswers((a) => ({ ...a, [idx]: payload })), [idx]);
  const goto = useCallback((to) => { setMode('live'); setReturnTo(idx); setIdx(Math.max(0, Math.min(to, total - 1))); }, [idx, total]);
  const finish = () => {
    if (finished.current) return; finished.current = true;
    const vals = Object.values(answers);
    const checks = vals.filter((a) => a && a.type === 'mc');
    const fin = vals.find((a) => a && a.type === 'final');
    const score = fin ? fin.score : 0, totalQ = FINAL.length;
    const practiceDone = PRACTICE_IDX.every((k) => answers[k] && answers[k].done);
    onFinished && onFinished({
      lessonId: LESSON_ID, lessonTitle: LESSON_TITLE,
      durationSec: Math.floor((Date.now() - startTime.current) / 1000),
      totalQuestions: totalQ, correctAnswers: score, scorePercent: Math.round((score / totalQ) * 100), passed: score >= 6 && practiceDone, testPassed: score >= 6,
      finalAttempts: fin ? fin.attempt : 0,
      checks: checks.map((c) => ({ firstTry: c.firstTry, tries: c.tries })),
      practiceDone,
      answers: Object.entries(answers).map(([i, a]) => ({ screen: Number(i) + 1, ...a })),
    });
  };
  const next = () => { setMode('review'); setSeen((s) => ({ ...s, [idx]: true })); if (returnTo != null) { const r = returnTo; setReturnTo(null); setIdx(r); } else setIdx((i) => Math.min(i + 1, total - 1)); };
  const restart = useCallback(() => { setMode('live'); setRev((r) => r + 1); }, []);
  if (!started) return <Cover onStart={sv.start} resume={sv.resume} />;
  const S = SCREENS[idx];
  const fin = Object.values(answers).find((a) => a && a.type === 'final');
  return <S key={`${idx}:${rev}`} idx={idx} total={total} lang={lang} stored={answers[idx]} testScore={fin ? fin.score : 0} seen={!!seen[idx]} review={mode === 'review' && !!seen[idx]} onAnswer={onAnswer} onNext={next} onBack={idx > 0 ? () => { setMode('review'); setIdx((i) => i - 1); } : null} onFinish={finish} onGoto={goto} onRestart={restart} />;
}
