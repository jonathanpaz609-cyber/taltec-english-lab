import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BarChart3,
  BookOpen,
  CheckCircle2,
  Eye,
  GraduationCap,
  Headphones,
  Lock,
  Music,
  PlayCircle,
  PlusCircle,
  Save,
  Sparkles,
  Trophy,
  User,
  Wand2
} from "lucide-react";

const starterLessons = [
  {
    id: 0,
    level: "A0",
    title: "Alphabet and Spelling",
    description: "Practica el alfabeto, deletreo y palabras básicas.",
    videoUrl: "https://www.youtube.com/embed/75p-N9YKqNo",
    fullText: "A is for apple. B is for book. C is for cat. My name is Ana. I spell it A N A.",
    hiddenWords: "apple, book, cat, name",
    blanks: [
      { before: "A is for ", answer: "apple", after: "." },
      { before: "B is for ", answer: "book", after: "." },
      { before: "C is for ", answer: "cat", after: "." },
      { before: "My ", answer: "name", after: " is Ana." }
    ]
  },
  {
    id: 1,
    level: "A1",
    title: "Basic Greetings",
    description: "Practica saludos, presentación personal y frases básicas.",
    videoUrl: "https://www.youtube.com/embed/tVlcKp3bWH8",
    fullText: "Hello, my name is Anna. I am happy to meet you. How are you today? I am very good, thank you.",
    hiddenWords: "name, happy, you, good",
    blanks: [
      { before: "Hello, my ", answer: "name", after: " is Anna." },
      { before: "I am ", answer: "happy", after: " to meet you." },
      { before: "How are ", answer: "you", after: " today?" },
      { before: "I am very ", answer: "good", after: ", thank you." }
    ]
  },
  {
    id: 2,
    level: "A2",
    title: "Daily Routine",
    description: "Escucha y completa verbos sobre rutinas diarias.",
    videoUrl: "https://www.youtube.com/embed/qD1pnquN_DM",
    fullText: "I wake up at seven. Then I take a shower. I usually eat breakfast at home. At night, I study English.",
    hiddenWords: "wake, take, eat, study",
    blanks: [
      { before: "I ", answer: "wake", after: " up at seven." },
      { before: "Then I ", answer: "take", after: " a shower." },
      { before: "I usually ", answer: "eat", after: " breakfast at home." },
      { before: "At night, I ", answer: "study", after: " English." }
    ]
  },
  {
    id: 3,
    level: "B1",
    title: "Future Goals",
    description: "Practica metas, planes y estructuras de futuro.",
    videoUrl: "https://www.youtube.com/embed/8ybW48rKBME",
    fullText: "Next year, I want to improve my English. I am going to travel more often. My biggest goal is to speak fluently. I need to be more consistent every week.",
    hiddenWords: "improve, travel, goal, consistent",
    blanks: [
      { before: "Next year, I want to ", answer: "improve", after: " my English." },
      { before: "I am going to ", answer: "travel", after: " more often." },
      { before: "My biggest ", answer: "goal", after: " is to speak fluently." },
      { before: "I need to be more ", answer: "consistent", after: " every week." }
    ]
  },
  {
    id: 4,
    level: "B2",
    title: "Giving Opinions",
    description: "Practica opiniones, argumentos y vocabulario más avanzado.",
    videoUrl: "https://www.youtube.com/embed/8ybW48rKBME",
    fullText: "In my opinion, learning English requires discipline, patience, and consistent practice. Students should focus on communication, not only grammar.",
    hiddenWords: "opinion, discipline, consistent, communication",
    blanks: [
      { before: "In my ", answer: "opinion", after: ", learning English requires discipline." },
      { before: "Learning English requires ", answer: "discipline", after: ", patience, and practice." },
      { before: "Students need ", answer: "consistent", after: " practice." },
      { before: "Students should focus on ", answer: "communication", after: ", not only grammar." }
    ]
  }
];

const students = [
  { name: "Alexa Ramón", level: "A1", progress: 68, streak: 4 },
  { name: "Liam", level: "A2", progress: 42, streak: 2 },
  { name: "Naomi", level: "B1", progress: 81, streak: 6 }
];

function convertYoutubeUrl(url) {
  if (!url) return "";
  if (url.includes("/embed/")) return url;

  const watchMatch = url.match(/[?&]v=([^&]+)/);
  if (watchMatch?.[1]) return `https://www.youtube.com/embed/${watchMatch[1]}`;

  const shortMatch = url.match(/youtu\.be\/([^?&]+)/);
  if (shortMatch?.[1]) return `https://www.youtube.com/embed/${shortMatch[1]}`;

  return url;
}

function escapeRegex(word) {
  return word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildBlanksFromText(fullText, hiddenWordsText) {
  const words = hiddenWordsText
    .split(",")
    .map((word) => word.trim())
    .filter(Boolean);

  if (!fullText.trim() || words.length === 0) return [];

  let cursor = 0;
  const blanks = [];

  words.forEach((word) => {
    const remainingText = fullText.slice(cursor);
    const regex = new RegExp(`\\b${escapeRegex(word)}\\b`, "i");
    const match = remainingText.match(regex);

    if (match && typeof match.index === "number") {
      const start = cursor + match.index;
      const end = start + match[0].length;

      blanks.push({
        before: fullText.slice(cursor, start),
        answer: match[0],
        after: ""
      });

      cursor = end;
    }
  });

  return blanks.map((blank, index) => ({
    ...blank,
    after: index === blanks.length - 1 ? fullText.slice(cursor) : ""
  }));
}

function Pill({ children }) {
  return <span className="pill">{children}</span>;
}

function PrimaryButton({ children, onClick, className = "", type = "button" }) {
  return (
    <button type={type} onClick={onClick} className={`primary-button ${className}`}>
      {children}
    </button>
  );
}

function SecondaryButton({ children, onClick, className = "" }) {
  return (
    <button onClick={onClick} className={`secondary-button ${className}`}>
      {children}
    </button>
  );
}

function Header({ view, setView }) {
  return (
    <header className="app-header">
      <div className="header-inner">
        <button onClick={() => setView("dashboard")} className="brand-button">
          <img src="/taltec-logo.jpg" alt="Taltec logo" className="brand-logo" />
          <div className="brand-copy">
            <p className="brand-title">TALTEC</p>
            <p className="brand-subtitle">English Lab</p>
          </div>
        </button>

        <nav className="nav-buttons">
          <button
            onClick={() => setView("dashboard")}
            className={view === "dashboard" ? "nav-button active" : "nav-button"}
          >
            Alumno
          </button>
          <button
            onClick={() => setView("teacher")}
            className={view === "teacher" || view === "createExercise" ? "nav-button active" : "nav-button"}
          >
            Profesor
          </button>
        </nav>
      </div>
    </header>
  );
}

function Login({ setView }) {
  const [username, setUsername] = useState("alumno");
  const [password, setPassword] = useState("taltec123");
  const [error, setError] = useState("");

  function handleLogin() {
    const cleanUser = username.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (cleanUser === "alumno" && cleanPassword === "taltec123") {
      setError("");
      setView("dashboard");
      return;
    }

    if (cleanUser === "profesor" && cleanPassword === "taltecpro") {
      setError("");
      setView("teacher");
      return;
    }

    setError("Usuario o contraseña incorrectos. Intenta con los accesos demo.");
  }

  return (
    <main className="login-page">
      <div className="login-grid">
        <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="hero-section">
          <div className="hero-badge">
            <Sparkles size={18} /> Plataforma exclusiva para alumnos Taltec
          </div>

          <div className="hero-logo-card">
            <img src="/taltec-logo.jpg" alt="Taltec" className="hero-logo" />
          </div>

          <h1>Practica inglés con ejercicios interactivos.</h1>
          <p>
            Una web app para practicar inglés con diálogos, videos educativos,
            ejercicios interactivos, puntaje y progreso por nivel.
          </p>

          <div className="pill-row">
            <Pill>A0</Pill>
            <Pill>A1</Pill>
            <Pill>A2</Pill>
            <Pill>B1</Pill>
            <Pill>B2</Pill>
            <Pill>Práctica semanal</Pill>
          </div>
        </motion.section>

        <motion.section initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="login-card">
          <div className="section-heading">
            <h2>Entrar a Taltec</h2>
            <p>Acceso demo para estudiantes y profesores.</p>
          </div>

          <div className="form-stack">
            <label>
              <span><User size={16} /> Usuario</span>
              <input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="alumno" />
            </label>

            <label>
              <span><Lock size={16} /> Contraseña</span>
              <input
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                type="password"
                placeholder="taltec123"
              />
            </label>

            {error && <div className="error-box">{error}</div>}

            <PrimaryButton onClick={handleLogin} className="full-width">Entrar a mi práctica</PrimaryButton>

            <div className="demo-access">
              <p><strong>Accesos demo</strong></p>
              <p><strong>Alumno:</strong> alumno / taltec123</p>
              <p><strong>Profesor:</strong> profesor / taltecpro</p>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}

function Dashboard({ setView, setSelectedLesson, lessons }) {
  return (
    <main className="page">
      <Header view="dashboard" setView={setView} />

      <section className="container">
        <div className="main-banner">
          <p>Alumno Taltec</p>
          <h1>Tu práctica de inglés de esta semana</h1>
          <span>
            Elige una actividad, mira el video educativo y completa las palabras faltantes.
            Tu progreso se guarda para que tu profesor pueda revisarlo.
          </span>
        </div>

        <div className="stats-grid">
          <div className="stat-card"><GraduationCap /><p>Nivel actual</p><h3>A2</h3></div>
          <div className="stat-card"><Trophy /><p>Puntaje promedio</p><h3>86%</h3></div>
          <div className="stat-card"><Music /><p>Prácticas hechas</p><h3>12</h3></div>
        </div>

        <h2 className="section-title">Actividades disponibles</h2>

        <div className="lesson-grid">
          {lessons.map((lesson) => (
            <motion.article key={lesson.id} whileHover={{ y: -5 }} className="lesson-card">
              <div className="lesson-top">
                <Pill>{lesson.level}</Pill>
                <PlayCircle />
              </div>
              <h3>{lesson.title}</h3>
              <p>{lesson.description}</p>
              <button
                onClick={() => {
                  setSelectedLesson(lesson);
                  setView("exercise");
                }}
              >
                Iniciar ejercicio
              </button>
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}

function Exercise({ lesson, setView }) {
  const activeLesson = lesson || starterLessons[0];
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);

  const score = useMemo(() => {
    const correct = activeLesson.blanks.filter((blank, index) => {
      return (answers[index] || "").trim().toLowerCase() === blank.answer.toLowerCase();
    }).length;

    return Math.round((correct / activeLesson.blanks.length) * 100);
  }, [answers, activeLesson]);

  return (
    <main className="page">
      <Header view="dashboard" setView={setView} />

      <section className="container">
        <button onClick={() => setView("dashboard")} className="back-button">
          <ArrowLeft size={18} /> Regresar
        </button>

        <div className="exercise-grid">
          <div className="panel">
            <div className="exercise-heading">
              <div>
                <Pill>{activeLesson.level}</Pill>
                <h1>{activeLesson.title}</h1>
                <p>Escucha y completa las palabras faltantes.</p>
              </div>

              {checked && (
                <div className="score-card">
                  <p>Puntaje</p>
                  <h3>{score}%</h3>
                </div>
              )}
            </div>

            <div className="video-frame">
              <iframe src={activeLesson.videoUrl} title="Taltec English Lab video" allowFullScreen />
            </div>
          </div>

          <div className="panel">
            <h2 className="section-title small">Completa el texto</h2>

            <div className="answer-stack">
              {activeLesson.blanks.map((blank, index) => {
                const isCorrect = (answers[index] || "").trim().toLowerCase() === blank.answer.toLowerCase();

                return (
                  <div key={index} className="answer-card">
                    <p>
                      {blank.before}
                      <input
                        value={answers[index] || ""}
                        onChange={(e) => setAnswers({ ...answers, [index]: e.target.value })}
                        placeholder="..."
                      />
                      {blank.after}
                    </p>

                    {checked && (
                      <span className={isCorrect ? "correct" : "incorrect"}>
                        <CheckCircle2 size={16} />
                        {isCorrect ? "Correcto" : `Respuesta: ${blank.answer}`}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            <PrimaryButton onClick={() => setChecked(true)} className="full-width margin-top">
              Revisar respuestas
            </PrimaryButton>
          </div>
        </div>
      </section>
    </main>
  );
}

function Teacher({ setView, lessons }) {
  return (
    <main className="page">
      <Header view="teacher" setView={setView} />

      <section className="container">
        <div className="teacher-hero">
          <div>
            <p>Panel del profesor</p>
            <h1>Seguimiento de alumnos</h1>
            <span>Aquí puedes revisar progreso y crear ejercicios nuevos para que aparezcan al alumno.</span>
          </div>

          <PrimaryButton onClick={() => setView("createExercise")}>
            <span className="inline-center"><PlusCircle size={20} /> Crear ejercicio</span>
          </PrimaryButton>
        </div>

        <div className="stats-grid">
          <div className="stat-card"><BarChart3 /><p>Alumnos activos</p><h3>24</h3></div>
          <div className="stat-card"><Trophy /><p>Promedio general</p><h3>78%</h3></div>
          <div className="stat-card"><Headphones /><p>Ejercicios creados</p><h3>{lessons.length}</h3></div>
        </div>

        <div className="panel">
          <h2 className="section-title small inline-center"><BookOpen /> Ejercicios disponibles</h2>
          <div className="mini-grid">
            {lessons.map((lesson) => (
              <div key={lesson.id} className="mini-card">
                <Pill>{lesson.level}</Pill>
                <h3>{lesson.title}</h3>
                <p>{lesson.blanks.length} palabras ocultas</p>
              </div>
            ))}
          </div>
        </div>

        <div className="student-table">
          <div className="student-row head">
            <p>Alumno</p>
            <p>Nivel</p>
            <p>Progreso</p>
            <p>Racha</p>
          </div>

          {students.map((student) => (
            <div key={student.name} className="student-row">
              <p><strong>{student.name}</strong></p>
              <p>{student.level}</p>
              <div>
                <div className="progress-track">
                  <div style={{ width: `${student.progress}%` }} />
                </div>
                <small>{student.progress}% completado</small>
              </div>
              <p><strong>{student.streak} días</strong></p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function CreateExercise({ setView, addLesson }) {
  const [form, setForm] = useState({
    title: "",
    level: "A0",
    videoUrl: "",
    fullText: "",
    hiddenWords: ""
  });
  const [saved, setSaved] = useState(false);

  const previewLesson = useMemo(() => {
    const blanks = buildBlanksFromText(form.fullText, form.hiddenWords);

    return {
      id: Date.now(),
      level: form.level,
      title: form.title || "Nuevo ejercicio",
      description: form.fullText
        ? form.fullText.slice(0, 90) + (form.fullText.length > 90 ? "..." : "")
        : "Ejercicio creado por Taltec.",
      videoUrl: convertYoutubeUrl(form.videoUrl),
      fullText: form.fullText,
      hiddenWords: form.hiddenWords,
      blanks
    };
  }, [form]);

  function updateField(field, value) {
    setSaved(false);
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function saveExercise() {
    if (!form.title.trim() || !form.videoUrl.trim() || !form.fullText.trim() || !form.hiddenWords.trim()) {
      alert("Completa título, video, texto y palabras ocultas para guardar el ejercicio.");
      return;
    }

    if (previewLesson.blanks.length === 0) {
      alert("No encontré las palabras ocultas dentro del texto. Revisa que estén escritas igual.");
      return;
    }

    addLesson({ ...previewLesson, id: Date.now() });
    setSaved(true);
  }

  return (
    <main className="page">
      <Header view="createExercise" setView={setView} />

      <section className="container">
        <button onClick={() => setView("teacher")} className="back-button">
          <ArrowLeft size={18} /> Regresar al panel
        </button>

        <div className="main-banner">
          <p>Creador Taltec</p>
          <h1>Crear nuevo ejercicio</h1>
          <span>
            Pega un video educativo o diálogo, escribe el texto y separa con comas
            las palabras que quieres ocultar. La app genera la vista previa automáticamente.
          </span>
        </div>

        <div className="creator-grid">
          <div className="panel">
            <h2 className="section-title small inline-center"><Wand2 /> Datos del ejercicio</h2>

            <div className="form-stack">
              <label>
                <span>Título</span>
                <input value={form.title} onChange={(e) => updateField("title", e.target.value)} placeholder="Ej. Dialogue: Introducing Yourself" />
              </label>

              <label>
                <span>Nivel</span>
                <select value={form.level} onChange={(e) => updateField("level", e.target.value)}>
                  <option>A0</option>
                  <option>A1</option>
                  <option>A2</option>
                  <option>B1</option>
                  <option>B2</option>
                </select>
              </label>

              <label>
                <span>Link de YouTube</span>
                <input value={form.videoUrl} onChange={(e) => updateField("videoUrl", e.target.value)} placeholder="https://www.youtube.com/watch?v=..." />
                <small>Acepta links normales de YouTube o links embed.</small>
              </label>

              <label>
                <span>Texto completo / diálogo</span>
                <textarea value={form.fullText} onChange={(e) => updateField("fullText", e.target.value)} placeholder="Escribe aquí el texto que el alumno escuchará..." />
              </label>

              <label>
                <span>Palabras a ocultar</span>
                <input value={form.hiddenWords} onChange={(e) => updateField("hiddenWords", e.target.value)} placeholder="name, Mexico, English, meet" />
                <small>Sepáralas con comas. Deben existir dentro del texto.</small>
              </label>

              <div className="button-grid">
                <SecondaryButton
                  onClick={() =>
                    setForm({
                      title: "Dialogue: Introducing Yourself",
                      level: "A0",
                      videoUrl: "https://www.youtube.com/watch?v=tVlcKp3bWH8",
                      fullText: "Hello, my name is Carlos. I am from Mexico. I study English at Taltec. Nice to meet you.",
                      hiddenWords: "name, Mexico, English, meet"
                    })
                  }
                >
                  Usar ejemplo
                </SecondaryButton>

                <PrimaryButton onClick={saveExercise}>
                  <span className="inline-center"><Save size={20} /> Guardar ejercicio</span>
                </PrimaryButton>
              </div>

              {saved && (
                <div className="success-box">
                  Ejercicio guardado. Ya aparece en el panel del profesor y en actividades del alumno.
                </div>
              )}
            </div>
          </div>

          <div className="panel">
            <h2 className="section-title small inline-center"><Eye /> Vista previa</h2>

            <div className="preview-card">
              <div className="lesson-top">
                <div>
                  <Pill>{previewLesson.level}</Pill>
                  <h3>{previewLesson.title}</h3>
                  <p>{previewLesson.blanks.length} palabras ocultas detectadas.</p>
                </div>
                <PlayCircle />
              </div>

              {previewLesson.videoUrl ? (
                <div className="video-frame compact">
                  <iframe src={previewLesson.videoUrl} title="Preview video" allowFullScreen />
                </div>
              ) : (
                <div className="empty-video">Aquí aparecerá el video</div>
              )}

              <div className="answer-stack">
                {previewLesson.blanks.length > 0 ? previewLesson.blanks.map((blank, index) => (
                  <div key={index} className="answer-card">
                    <p>
                      {blank.before}
                      <span className="blank-chip">...</span>
                      {blank.after}
                    </p>
                    <small>Respuesta: {blank.answer}</small>
                  </div>
                )) : (
                  <div className="empty-state">Escribe texto y palabras ocultas para generar los espacios.</div>
                )}
              </div>
            </div>

            <div className="tip-box">
              <h3>Cómo usarlo en clase</h3>
              <p>
                El profesor crea el ejercicio, lo guarda y después el alumno lo resuelve desde su panel.
                En la versión real, este avance se guardaría en la base de datos.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const [view, setView] = useState("login");
  const [lessons, setLessons] = useState(starterLessons);
  const [selectedLesson, setSelectedLesson] = useState(starterLessons[0]);

  function addLesson(newLesson) {
    setLessons((prev) => [newLesson, ...prev]);
    setSelectedLesson(newLesson);
  }

  if (view === "login") return <Login setView={setView} />;
  if (view === "exercise") return <Exercise lesson={selectedLesson} setView={setView} />;
  if (view === "teacher") return <Teacher setView={setView} lessons={lessons} />;
  if (view === "createExercise") return <CreateExercise setView={setView} addLesson={addLesson} />;

  return <Dashboard setView={setView} setSelectedLesson={setSelectedLesson} lessons={lessons} />;
}
