import { useState } from "react";
import {
  Home,
  Calendar,
  BookOpen,
  CreditCard,
  Plus,
  Mail,
  Bell,
  IdCard,
  X,
  Check,
  Pencil,
  Trash2,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────

interface Course {
  id: number;
  name: string;
  modality: string;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

// ─── Initial data ─────────────────────────────────────────────────────────────

const INITIAL_COURSES: Course[] = [
  { id: 1, name: "Problemas y Desafíos en el Perú Actual", modality: "Virtual en vivo" },
  { id: 2, name: "Ciudadanía y Reflexión Ética", modality: "Virtual 24/7" },
  { id: 3, name: "Investigación Académica", modality: "Virtual 24/7" },
  { id: 4, name: "Tecnologías del Aprendizaje", modality: "Virtual 24/7" },
  { id: 5, name: "Bases Biológicas del Comportamiento", modality: "Virtual en vivo" },
  { id: 6, name: "Estadística Descriptiva para Psicología", modality: "Virtual en vivo" },
];

const INITIAL_NAV: NavItem[] = [
  { id: "inicio", label: "Inicio", icon: <Home size={22} /> },
  { id: "calendario", label: "Calendario", icon: <Calendar size={22} /> },
  { id: "cursos", label: "Cursos", icon: <BookOpen size={22} /> },
  { id: "pagos", label: "Pagos", icon: <CreditCard size={22} /> },
];

// ─── Edit Nav Modal ────────────────────────────────────────────────────────────

function EditNavModal({
  item,
  onSave,
  onClose,
}: {
  item: NavItem;
  onSave: (updated: NavItem) => void;
  onClose: () => void;
}) {
  const [label, setLabel] = useState(item.label);

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div
        className="w-full max-w-sm bg-white rounded-t-2xl p-6 pb-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold text-gray-800">Editar opción</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        <label className="block text-sm text-gray-500 mb-1">Etiqueta</label>
        <input
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#f05a6e] bg-gray-50"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          maxLength={20}
        />
        <button
          className="mt-5 w-full py-3 rounded-xl text-white text-sm font-semibold"
          style={{ background: "linear-gradient(135deg, #f7706a 0%, #f04b5e 100%)" }}
          onClick={() => {
            if (label.trim()) onSave({ ...item, label: label.trim() });
          }}
        >
          Guardar cambios
        </button>
      </div>
    </div>
  );
}

// ─── Add Course Modal ──────────────────────────────────────────────────────────

function AddCourseModal({
  onAdd,
  onClose,
}: {
  onAdd: (course: Omit<Course, "id">) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState("");
  const [modality, setModality] = useState("Virtual 24/7");

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40" onClick={onClose}>
      <div
        className="w-full max-w-sm bg-white rounded-t-2xl p-6 pb-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-base font-semibold text-gray-800">Agregar curso</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X size={20} />
          </button>
        </div>
        <label className="block text-sm text-gray-500 mb-1">Nombre del curso</label>
        <input
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#f05a6e] bg-gray-50 mb-4"
          placeholder="Ej. Matemáticas Avanzadas"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label className="block text-sm text-gray-500 mb-1">Modalidad</label>
        <select
          className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 focus:outline-none focus:border-[#f05a6e] bg-gray-50 mb-5"
          value={modality}
          onChange={(e) => setModality(e.target.value)}
        >
          <option>Virtual 24/7</option>
          <option>Virtual en vivo</option>
          <option>Presencial</option>
          <option>Semipresencial</option>
        </select>
        <button
          className="w-full py-3 rounded-xl text-white text-sm font-semibold disabled:opacity-40"
          style={{ background: "linear-gradient(135deg, #f7706a 0%, #f04b5e 100%)" }}
          disabled={!name.trim()}
          onClick={() => {
            if (name.trim()) onAdd({ name: name.trim(), modality });
          }}
        >
          Agregar curso
        </button>
      </div>
    </div>
  );
}

// ─── Course Card ───────────────────────────────────────────────────────────────

// ─── Course Detail ─────────────────────────────────────────────────────────────

const COURSE_GRADES: Record<number, { code: string; name: string; pct: number; ns: boolean; nota: number }[]> = {
  1: [
    { code: "PC1",  name: "Practica Calificada 1",  pct: 20, ns: false, nota: 14 },
    { code: "AP1",  name: "Avance De Portafolio 1", pct: 15, ns: false, nota: 13 },
    { code: "AP2",  name: "Avance De Portafolio 2", pct: 15, ns: false, nota: 15 },
    { code: "PC2",  name: "Practica Calificada 2",  pct: 20, ns: false, nota: 14 },
    { code: "PA",   name: "Participacion En Clase",  pct: 10, ns: false, nota: 16 },
    { code: "PTF",  name: "Portafolio Final",        pct: 20, ns: false, nota: 15 },
  ],
  2: [
    { code: "TA1",  name: "Tarea Academica 1",      pct: 10, ns: false, nota: 18 },
    { code: "PC1",  name: "Practica Calificada 1",  pct: 20, ns: false, nota: 15 },
    { code: "TA2",  name: "Tarea Academica 2",      pct: 20, ns: false, nota: 20 },
    { code: "PC2",  name: "Practica Calificada 2",  pct: 20, ns: false, nota: 20 },
    { code: "EXFN", name: "Examen Final",            pct: 30, ns: false, nota: 20 },
  ],
  3: [
    { code: "TA1",  name: "Tarea Academica 1",      pct: 15, ns: false, nota: 13 },
    { code: "TA2",  name: "Tarea Academica 2",      pct: 15, ns: false, nota: 18 },
    { code: "TA3",  name: "Tarea Academica 3",      pct: 15, ns: false, nota: 14 },
    { code: "PA",   name: "Participacion En Clase",  pct: 35, ns: false, nota: 14 },
    { code: "PROY", name: "Proyecto Final",          pct: 20, ns: false, nota: 10 },
  ],
  4: [
    { code: "TA1",  name: "Tarea Academica 1",      pct: 10, ns: true,  nota: 0  },
    { code: "TA2",  name: "Tarea Academica 2",      pct: 10, ns: false, nota: 20 },
    { code: "TA3",  name: "Tarea Academica 3",      pct: 10, ns: false, nota: 20 },
    { code: "DE",   name: "Debate",                  pct: 20, ns: false, nota: 20 },
    { code: "PA",   name: "Participacion En Clase",  pct: 20, ns: false, nota: 14 },
    { code: "PROY", name: "Proyecto Final",          pct: 30, ns: false, nota: 20 },
  ],
  5: [
    { code: "TA1",  name: "Tarea Academica 1",      pct: 20, ns: false, nota: 13  },
    { code: "TA2",  name: "Tarea Academica 2",      pct: 25, ns: false, nota: 14  },
    { code: "EXPA", name: "Examen Parcial",          pct: 20, ns: false, nota: 15  },
    { code: "PA",   name: "Participacion En Clase",  pct: 10, ns: false, nota: 12  },
    { code: "EXFN", name: "Examen Final",            pct: 25, ns: false, nota: 16  },
  ],
  6: [
    { code: "TA1", name: "Tarea Academica 1",       pct: 20, ns: false, nota: 14 },
    { code: "TA2", name: "Tarea Academica 2",       pct: 20, ns: false, nota: 13 },
    { code: "AIF", name: "Avance De Informe",       pct: 20, ns: false, nota: 15 },
    { code: "PA",  name: "Participacion En Clase",  pct: 10, ns: false, nota: 14 },
    { code: "IF",  name: "Informe Final",           pct: 30, ns: false, nota: 16 },
  ],
};

function CourseDetail({ course, courses, onBack, onOpen }: { course: Course; courses: Course[]; onBack: () => void; onOpen: (c: Course) => void }) {
  const [tab, setTab] = useState<"progreso" | "informacion">("progreso");
  const grades = COURSE_GRADES[course.id] ?? [];
  const hasNS = grades.some((g) => g.ns);
  const pp = grades.length
    ? Math.round(grades.reduce((acc, g) => acc + g.nota * g.pct, 0) / 100)
    : null;

  return (
    <div className="flex flex-col h-full overflow-hidden bg-[#f0f2f7]">
      {/* Sub-header */}
      <div className="shrink-0 px-4 pt-10 pb-3 flex items-center gap-3 bg-[#f0f2f7]">
        <button onClick={onBack} className="text-[#f05a6e] p-1">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M12 5l-7 7 7 7"/>
          </svg>
        </button>
        <span className="text-base font-bold text-gray-900">Cursos</span>
      </div>

      {/* Horizontal course strip */}
      <div className="shrink-0 px-4 pb-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        <div className="flex gap-3" style={{ minWidth: "max-content" }} />
      </div>

      {/* Tabs */}
      <div className="shrink-0 bg-white flex border-b border-gray-100">
        {(["progreso", "informacion"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`flex-1 py-3.5 text-sm font-medium transition-colors ${tab === t ? "text-gray-900" : "text-gray-400"}`}
          >
            {t === "progreso" ? "Progreso" : "Información"}
            {tab === t && <div className="h-0.5 mt-2 rounded-full mx-auto" style={{ background: "#f04b5e", width: "50%" }} />}
          </button>
        ))}
      </div>

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 py-4 pb-8" style={{ scrollbarWidth: "none" }}>
        {tab === "progreso" && (
          <div className="flex flex-col gap-4">
            <p className="text-xs font-bold text-gray-500 tracking-wider">NOTAS</p>

            {/* PP Card */}
            <div className="bg-white rounded-2xl px-5 py-4 shadow-sm flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-amber-500">
                  PP <span className="font-normal text-gray-500">Promedio Ponderado</span>
                </p>
                <p className="text-xs font-bold text-amber-500 mt-1">EN PROCESO</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-4xl font-black text-gray-900">{pp ?? "—"}</span>
                <div className="w-9 h-9 rounded-full border-4 border-amber-400 flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-amber-400" />
                </div>
              </div>
            </div>

            {/* Grades table */}
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <span className="text-xs font-bold text-gray-500 tracking-wider">EVALUACIÓN</span>
                <span className="text-xs font-bold text-gray-500 tracking-wider">NOTA</span>
              </div>
              {grades.map((g, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-3 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-gray-800 shrink-0" />
                    <span className="text-sm font-bold text-gray-900 shrink-0">{g.code}</span>
                    <span className="text-sm text-gray-500 truncate">{g.name}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <span className="text-xs border border-gray-300 rounded px-1.5 py-0.5 text-gray-600">{g.pct}%</span>
                    {g.ns && <span className="text-xs font-bold text-[#f04b5e]">NS</span>}
                    <span className={`text-sm font-bold w-6 text-right ${g.ns ? "text-gray-400" : "text-gray-900"}`}>
                      {g.nota === -1 ? "—" : g.nota === 0 ? "00" : g.nota}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {hasNS && (
              <p className="text-xs px-1">
                <span className="font-bold text-[#f04b5e]">NS</span>{" "}
                <span className="text-gray-500">No se presentó.</span>
              </p>
            )}

            <button
              className={`w-full py-4 rounded-2xl text-sm font-semibold ${
                grades.some((g) => g.nota === -1)
                  ? "text-white bg-gray-900"
                  : "text-gray-400 bg-gray-200"
              }`}
            >
              Calcula tus próximas notas
            </button>
          </div>
        )}

        {tab === "informacion" && (
          <div className="flex flex-col gap-4">
            {/* Modalidad + stats */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <div className="px-5 py-4 border-b border-gray-100">
                <p className="text-sm text-gray-700">
                  Modalidad del curso: <span className="font-bold text-gray-900">{course.modality}</span>
                </p>
              </div>
              <div className="grid grid-cols-3 divide-x divide-gray-100">
                {[["Créditos", "4"], ["Pertenece\nal ciclo", "2"], ["# de veces\ncursado", "1"]].map(([label, val]) => (
                  <div key={label} className="flex flex-col px-4 py-4 gap-2">
                    <span className="text-xs text-gray-400 leading-tight whitespace-pre-line">{label}</span>
                    <span className="text-3xl font-black text-gray-900">{val}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Docentes */}
            <p className="text-base font-bold text-gray-900 px-1">Docentes</p>
            <div className="bg-white rounded-2xl px-5 py-5 shadow-sm flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-blue-50 flex items-center justify-center shrink-0 overflow-hidden">
                <svg viewBox="0 0 64 64" width="56" height="56" fill="none">
                  <circle cx="32" cy="22" r="13" fill="#b8cdd8"/>
                  <ellipse cx="32" cy="54" rx="22" ry="15" fill="#b8cdd8"/>
                </svg>
              </div>
              <p className="text-base font-bold text-gray-900 leading-snug">
                Arguelles De La Cruz,<br />Antonella
              </p>
            </div>

            {/* Contenido */}
            <p className="text-base font-bold text-gray-900 px-1">Contenido</p>
            <div className="bg-white rounded-2xl px-5 py-5 shadow-sm flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-gray-100 flex items-center justify-center shrink-0">
                <span className="text-[11px] font-black text-gray-900 leading-none tracking-tight">
                  <span className="bg-gray-900 text-white px-0.5 rounded-sm">UTP</span>
                  <span className="text-[#f04b5e] font-black">+</span>
                  <span>class</span>
                </span>
              </div>
              <div>
                <p className="text-sm text-gray-500 leading-snug mb-2">
                  Material del curso, detalle de tareas y más
                </p>
                <p className="text-sm font-bold text-gray-900">
                  Ir a UTP+class <span className="text-[#f04b5e]">→</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Course Card ───────────────────────────────────────────────────────────────

function CourseCard({
  course,
  onDelete,
  onEdit,
  onOpen,
}: {
  course: Course;
  onDelete: (id: number) => void;
  onEdit: (course: Course) => void;
  onOpen: (course: Course) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(course.name);
  const [modality, setModality] = useState(course.modality);

  return (
    <div className="bg-white rounded-2xl px-5 py-4 shadow-sm">
      {editing ? (
        <div>
          <input
            className="w-full border-b border-gray-200 text-sm font-semibold text-gray-800 pb-1 mb-2 focus:outline-none focus:border-[#f05a6e] bg-transparent"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select
            className="w-full text-xs text-gray-500 bg-transparent focus:outline-none border-b border-gray-100 pb-1 mb-3"
            value={modality}
            onChange={(e) => setModality(e.target.value)}
          >
            <option>Virtual 24/7</option>
            <option>Virtual en vivo</option>
            <option>Presencial</option>
            <option>Semipresencial</option>
          </select>
          <div className="flex gap-2 justify-end">
            <button
              onClick={() => { setName(course.name); setModality(course.modality); setEditing(false); }}
              className="text-gray-400 hover:text-gray-600"
            >
              <X size={16} />
            </button>
            <button
              onClick={() => { onEdit({ ...course, name, modality }); setEditing(false); }}
              className="text-[#f05a6e]"
            >
              <Check size={16} />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex items-start justify-between gap-2 cursor-pointer" onClick={() => onOpen(course)}>
          <div>
            <p className="text-sm font-semibold text-gray-800 leading-snug">{course.name}</p>
            <p className="text-xs text-gray-400 mt-1">{course.modality}</p>
          </div>
          <div className="flex gap-2 shrink-0 pt-0.5" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setEditing(true)} className="text-gray-300 hover:text-[#f05a6e]">
              <Pencil size={15} />
            </button>
            <button onClick={() => onDelete(course.id)} className="text-gray-300 hover:text-red-400">
              <Trash2 size={15} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Page: Matriculados ────────────────────────────────────────────────────────

function PageMatriculados({
  courses,
  onDelete,
  onEdit,
  onOpen,
}: {
  courses: Course[];
  onDelete: (id: number) => void;
  onEdit: (course: Course) => void;
  onOpen: (course: Course) => void;
}) {
  return (
    <div className="flex flex-col gap-3">
      {courses.map((c) => (
        <CourseCard key={c.id} course={c} onDelete={onDelete} onEdit={onEdit} onOpen={onOpen} />
      ))}
    </div>
  );
}

// ─── Page: Avance ─────────────────────────────────────────────────────────────

function PageAvance() {
  return (
    <div className="flex flex-col gap-4 -mx-1">
      {/* Mis datos */}
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
        <div className="px-5 py-3 border-b border-gray-100">
          <p className="text-sm font-bold text-gray-900">Mis datos</p>
        </div>
        <div className="px-5 py-4 flex flex-col gap-2">
          {[
            ["Carrera", "Psicologia"],
            ["Plan", "SICO26V3"],
            ["Campus", "Campus Virtual"],
            ["Modalidad de carrera", "A Distancia - 100% Virtual"],
          ].map(([label, value]) => (
            <p key={label} className="text-sm text-gray-800">
              <span className="font-bold">{label}:</span> {value}
            </p>
          ))}
        </div>
      </div>

      {/* Cursos obligatorios */}
      <div>
        <p className="text-base font-bold text-gray-900 mb-3 px-1">Cursos obligatorios</p>
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-3 divide-x divide-gray-100">
            {[["52", "Requeridos"], ["5", "Aprobados"], ["47", "Pendientes"]].map(([num, label]) => (
              <div key={label} className="flex flex-col items-center py-5 gap-1">
                <span className="text-2xl font-bold text-gray-900">{num}</span>
                <span className="text-xs text-gray-500">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="h-px bg-blue-100 mx-1" />

      {/* Créditos */}
      <div>
        <div className="flex items-center justify-between mb-1 px-1">
          <p className="text-base font-bold text-gray-900">Créditos</p>
          <button className="text-xs text-indigo-500 font-medium flex items-center gap-1">
            ¿Qué son los créditos? <span className="w-4 h-4 rounded-full border border-indigo-400 flex items-center justify-center text-[10px]">i</span>
          </button>
        </div>
        <p className="text-sm font-bold text-gray-800 mb-2 px-1">Obligatorios</p>
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-3 divide-x divide-gray-100">
            {[["196", "Requeridos"], ["16", "Aprobados"], ["180", "Pendientes"]].map(([num, label]) => (
              <div key={label} className="flex flex-col items-center py-5 gap-1">
                <span className="text-2xl font-bold text-gray-900">{num}</span>
                <span className="text-xs text-gray-500">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Placeholder pages ────────────────────────────────────────────────────────

function MonthGrid({ year, month, today }: { year: number; month: number; today: Date }) {
  const MONTH_NAMES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
  const DAY_LABELS = ["L","M","M","J","V","S","D"];

  const firstDay = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // offset: Monday=0 … Sunday=6
  const startOffset = (firstDay.getDay() + 6) % 7;

  const cells: (number | null)[] = [
    ...Array(startOffset).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  // pad to full weeks
  while (cells.length % 7 !== 0) cells.push(null);

  const isToday = (d: number) =>
    today.getFullYear() === year && today.getMonth() === month && today.getDate() === d;

  const isPast = (d: number) => new Date(year, month, d) < today;

  return (
    <div className="bg-white rounded-2xl px-4 py-4 shadow-sm mb-5">
      <p className="text-sm font-bold text-gray-800 mb-3">
        {MONTH_NAMES[month]} {year}
      </p>
      <div className="grid grid-cols-7 text-center mb-1">
        {DAY_LABELS.map((l, i) => (
          <div key={i} className="text-[11px] font-semibold text-gray-400 pb-2">{l}</div>
        ))}
      </div>
      <div className="grid grid-cols-7 text-center gap-y-1">
        {cells.map((d, i) => (
          <div key={i} className="flex items-center justify-center h-9">
            {d !== null && (
              <div
                className={`w-9 h-9 flex items-center justify-center rounded-full text-sm font-semibold transition-colors ${
                  isToday(d)
                    ? "text-white"
                    : isPast(d)
                    ? "text-gray-300"
                    : "text-gray-700"
                }`}
                style={isToday(d) ? { background: "#4f46e5" } : {}}
              >
                {d}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function PageCalendario() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const currentYear = today.getFullYear();
  const currentMonth = today.getMonth();

  // All months from current month to December of current year
  const months: { year: number; month: number }[] = [];
  for (let m = currentMonth; m <= 11; m++) {
    months.push({ year: currentYear, month: m });
  }

  const MONTH_NAMES = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];

  const scrollToToday = () => {
    document.getElementById("today-anchor")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex flex-col -mx-1">
      {/* Header */}
      <div className="flex items-center justify-between px-1 mb-4">
        <p className="text-sm text-gray-600">
          Estás viendo: <span className="font-bold text-gray-900">{MONTH_NAMES[currentMonth]} — Dic {currentYear}</span>
        </p>
        <button
          onClick={scrollToToday}
          className="text-xs font-semibold px-3 py-1.5 rounded-lg border-2 border-indigo-500 text-indigo-600"
        >
          Ir a Hoy
        </button>
      </div>

      <div id="today-anchor" />

      {months.map(({ year, month }) => (
        <MonthGrid key={`${year}-${month}`} year={year} month={month} today={today} />
      ))}
    </div>
  );
}

function PagePagos() {
  const [showPendientes, setShowPendientes] = useState(true);
  const [showRealizados, setShowRealizados] = useState(true);

  return (
    <div className="flex flex-col gap-0 -mx-1">
      {/* Intro */}
      <p className="text-sm text-gray-600 leading-relaxed px-1 mb-4">
        Revisa tus pagos pendientes y realizados de los ciclos recientes. También, descubre tus opciones de pago.
      </p>

      {/* Opciones de pago */}
      <button
        className="w-full py-4 rounded-xl text-white text-sm font-bold mb-4"
        style={{ background: "#3730a3" }}
      >
        Opciones de pago
      </button>

      <div className="h-px bg-gray-200 mb-4" />

      {/* ── PENDIENTES ── */}
      <button
        className="flex items-center justify-between w-full mb-3 px-1"
        onClick={() => setShowPendientes((v) => !v)}
      >
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">Pendientes</span>
          <span className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 text-xs font-bold flex items-center justify-center">3</span>
        </div>
        <span className="text-indigo-500 text-lg">{showPendientes ? "∧" : "∨"}</span>
      </button>

      {showPendientes && (
        <div className="flex flex-col gap-0 mb-2">
          <div className="h-px bg-gray-200 mb-3" />

          {/* Ciclo 1 — Vencido (prioridad arriba) */}
          <p className="text-xs text-gray-400 font-medium mb-2 px-1">2026 - Ciclo 1 Marzo</p>
          <div className="bg-white rounded-xl overflow-hidden mb-4 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <span className="text-sm font-bold text-gray-900">Cuota 5</span>
              <span className="text-sm font-bold text-[#f04b5e]">S/ 550.12</span>
            </div>
            <div className="px-4 py-2 border-b border-gray-100">
              <p className="text-xs text-[#f04b5e] text-right">¡Paga hoy y evita que la mora crezca!</p>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-gray-500">Vencimiento: 22 Jul 2026</span>
              <span className="text-xs font-bold text-white px-3 py-1 rounded-full" style={{ background: "#7f1d1d" }}>
                Vencido
              </span>
            </div>
          </div>

          {/* Ciclo 2 Agosto */}
          <p className="text-xs text-gray-400 font-medium mb-2 px-1">2026 - Ciclo 2 Agosto</p>
          <div className="bg-white rounded-xl overflow-hidden mb-3 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <span className="text-sm font-bold text-gray-900">Matrícula de Agosto 2026</span>
              <span className="text-sm font-semibold text-gray-800">S/ 315.00</span>
            </div>
            <div className="flex items-center justify-between px-4 py-3">
              <span className="text-xs text-gray-500">Vencimiento: 12 Ago 2026</span>
            </div>
          </div>

          <div className="bg-white rounded-xl overflow-hidden mb-3 shadow-sm">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <span className="text-sm font-bold text-gray-900">Programa de Salud Estudiant...</span>
              <span className="text-sm font-semibold text-gray-800">S/ 30.00</span>
            </div>
            <div className="flex items-center justify-between px-4 py-2 border-b border-gray-100">
              <span className="text-xs text-gray-500">Vencimiento: 13 Ago 2026</span>
            </div>
            <div className="px-4 py-3 text-xs text-white font-medium rounded-b-none" style={{ background: "#3730a3" }}>
              Si tienes otro seguro, valídalo hasta el 15 Ago 2026
            </div>
          </div>

          {/* Deuda total */}
          <div className="bg-white rounded-xl px-4 py-4 shadow-sm flex items-center justify-between border border-gray-200 mb-2">
            <span className="text-sm font-bold text-gray-900">Deuda total</span>
            <span className="text-sm font-bold text-gray-900">S/ 895.12</span>
          </div>
        </div>
      )}

      <div className="h-px bg-gray-200 my-3" />

      {/* ── REALIZADOS ── */}
      <button
        className="flex items-center justify-between w-full mb-3 px-1"
        onClick={() => setShowRealizados((v) => !v)}
      >
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">Realizados</span>
          <span className="w-7 h-7 rounded-full bg-gray-200 text-gray-600 text-xs font-bold flex items-center justify-center">6</span>
        </div>
        <span className="text-indigo-500 text-lg">{showRealizados ? "∧" : "∨"}</span>
      </button>

      {showRealizados && (
        <div className="flex flex-col gap-0">
          <div className="h-px bg-gray-200 mb-3" />
          <p className="text-xs text-gray-400 font-medium mb-2 px-1">2026 - Ciclo 1 Marzo</p>

          {[
            { nombre: "Cuota 4", monto: "S/ 550.36", fecha: "28 Jun 2026" },
            { nombre: "Cuota 3", monto: "S/ 551.98", fecha: "24 Jun 2026" },
            { nombre: "Cuota 2", monto: "S/ 536.25", fecha: "21 Abr 2026" },
            { nombre: "Cuota 1", monto: "S/ 550.66", fecha: "07 Abr 2026" },
            { nombre: "Programa de Salud Estudiant...", monto: "S/ 30.00", fecha: "17 Feb 2026" },
            { nombre: "Matrícula de Marzo 2026", monto: "S/ 315.00", fecha: "17 Feb 2026" },
          ].map((p, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden mb-3 shadow-sm">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
                <span className="text-sm font-bold text-gray-900">{p.nombre}</span>
                <span className="text-sm font-semibold text-gray-800">{p.monto}</span>
              </div>
              <div className="flex items-center justify-between px-4 py-3">
                <span className="text-xs text-gray-500">Fecha de pago: {p.fecha}</span>
                <span className="text-xs font-bold text-white px-3 py-1 rounded-full" style={{ background: "#16a34a" }}>
                  Pagado
                </span>
              </div>
            </div>
          ))}

          {/* Ver historial */}
          <button
            className="w-full py-4 rounded-xl text-sm font-bold border-2 mt-1 mb-4"
            style={{ borderColor: "#3730a3", color: "#3730a3" }}
          >
            Ver historial de pagos en UTP+portal ↗
          </button>
        </div>
      )}
    </div>
  );
}

function PageInicio({ onGoCalendario }: { onGoCalendario: () => void }) {
  return (
    <div className="flex flex-col gap-4 -mx-1">
      {/* Pendientes */}
      <div className="bg-white rounded-2xl px-5 py-4 shadow-sm flex items-center gap-3">
        <span className="text-gray-400 text-base">🕐</span>
        <p className="text-sm text-gray-700">No hay más pendientes por hoy</p>
      </div>

      {/* Ver mi calendario */}
      <button
        onClick={onGoCalendario}
        className="w-full py-4 rounded-xl text-sm font-medium text-gray-700 flex items-center justify-center gap-2"
        style={{ background: "#dce8f5" }}
      >
        <span>📅</span> Ver mi calendario
      </button>

      {/* Modalidad */}
      <div className="bg-white rounded-2xl px-4 py-4 shadow-sm flex items-center gap-3 border border-indigo-100">
        <span className="text-indigo-400 text-lg">📌</span>
        <p className="text-sm text-gray-700">
          Estas inscrito en: <span className="font-bold">Modalidad a Distancia - 100% Virtual</span>
        </p>
      </div>

      {/* Anuncios */}
      <div>
        <p className="text-base font-bold text-gray-900 mb-3 px-1">Anuncios</p>
        <div className="bg-white rounded-2xl px-5 py-5 shadow-sm relative overflow-hidden">
          {/* decorative circles */}
          <div className="absolute right-4 top-3 opacity-20">
            <div className="w-16 h-16 rounded-full border-4 border-blue-300" />
            <div className="w-10 h-10 rounded-full border-4 border-blue-300 absolute -top-2 right-2" />
          </div>
          {/* calendar emoji illustration */}
          <div className="absolute right-3 top-6 text-5xl select-none">📅</div>
          <div className="pr-16">
            <p className="text-base font-bold text-gray-900 leading-tight mb-1">
              Información matrícula<br />Agosto 2026
            </p>
            <p className="text-xs text-gray-500 mb-3">Te acompañamos paso a paso</p>
            <button className="text-sm font-semibold text-indigo-500">
              Guía rápida y sencilla →
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}

// ─── Root App ─────────────────────────────────────────────────────────────────

export default function App() {
  const [activeTab, setActiveTab] = useState("cursos");
  const [courseTab, setCourseTab] = useState<"matriculados" | "avance">("matriculados");
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);
  const [navItems, setNavItems] = useState<NavItem[]>(INITIAL_NAV);
  const [editingNav, setEditingNav] = useState<NavItem | null>(null);
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [nextId, setNextId] = useState(100);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);

  function handleDeleteCourse(id: number) {
    setCourses((prev) => prev.filter((c) => c.id !== id));
  }

  function handleEditCourse(updated: Course) {
    setCourses((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  }

  function handleAddCourse(data: Omit<Course, "id">) {
    setCourses((prev) => [...prev, { id: nextId, ...data }]);
    setNextId((n) => n + 1);
    setShowAddCourse(false);
  }

  function handleSaveNav(updated: NavItem) {
    setNavItems((prev) => prev.map((n) => (n.id === updated.id ? updated : n)));
    setEditingNav(null);
  }

  const pageTitle: Record<string, string> = {
    inicio: "¡Hola!",
    calendario: "Calendario",
    cursos: "Cursos",
    pagos: "Pagos",
  };

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ background: "#e8eaf0" }}>
      {/* Phone shell */}
      <div
        className="relative flex flex-col overflow-hidden shadow-2xl"
        style={{
          width: "min(390px, 100vw)",
          height: "min(844px, 100svh)",
          borderRadius: "min(2rem, 0px)",
          background: "#f0f2f7",
        }}
      >
        {/* ── Detail view (overlays everything when a course is selected) ── */}
        {selectedCourse ? (
          <div className="flex flex-col flex-1 overflow-hidden bg-[#f0f2f7]">
            <CourseDetail
              course={selectedCourse}
              courses={courses}
              onBack={() => setSelectedCourse(null)}
              onOpen={setSelectedCourse}
            />
          </div>
        ) : (
          <>
            {/* ── Header ── */}
            <div
              className="shrink-0 px-5 pt-10 pb-6"
              style={{ background: "linear-gradient(160deg, #f9756f 0%, #f04b5e 100%)" }}
            >
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center overflow-hidden border-2 border-white/40">
                    <span className="text-lg">🧑‍🎓</span>
                  </div>
                  <span className="text-white text-sm font-semibold tracking-wide">U25314657</span>
                </div>
                <div className="flex items-center gap-4">
                  <IdCard size={22} className="text-white/90" />
                  <Mail size={22} className="text-white/90" />
                  <div className="relative">
                    <Bell size={22} className="text-white/90" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full border border-white" />
                  </div>
                </div>
              </div>
              <h1 className="text-white text-2xl font-bold">{pageTitle[activeTab]}</h1>
            </div>

            {/* ── Tabs (only on Cursos) ── */}
            {activeTab === "cursos" && (
              <div className="shrink-0 bg-white flex border-b border-gray-100">
                {(["matriculados", "avance"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setCourseTab(tab)}
                    className={`flex-1 py-3.5 text-sm font-medium transition-colors ${
                      courseTab === tab ? "text-gray-900" : "text-gray-400"
                    }`}
                  >
                    {tab === "matriculados" ? "Matriculados" : "Avance de plan de estudio"}
                    {courseTab === tab && (
                      <div
                        className="h-0.5 mt-2 rounded-full mx-auto"
                        style={{ background: "#f04b5e", width: "60%" }}
                      />
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* ── Content ── */}
            <div className="flex-1 overflow-y-auto px-4 py-4 pb-24" style={{ scrollbarWidth: "none" }}>
              {activeTab === "inicio" && <PageInicio onGoCalendario={() => setActiveTab("calendario")} />}
              {activeTab === "calendario" && <PageCalendario />}
              {activeTab === "pagos" && <PagePagos />}
              {activeTab === "cursos" && courseTab === "matriculados" && (
                <PageMatriculados
                  courses={courses}
                  onDelete={handleDeleteCourse}
                  onEdit={handleEditCourse}
                  onOpen={setSelectedCourse}
                />
              )}
              {activeTab === "cursos" && courseTab === "avance" && (
                <PageAvance />
              )}
            </div>
          </>
        )}

        {/* ── Bottom Nav ── */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-3 pt-2 pb-4 flex items-center"
          style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.06)" }}
        >
          <div className="flex-1 flex justify-around">
            {navItems.map((item) => (
              <div key={item.id} className="flex flex-col items-center gap-0.5 relative group">
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center gap-0.5 px-2 pt-1 transition-colors ${
                    activeTab === item.id ? "text-[#f05a6e]" : "text-gray-400"
                  }`}
                >
                  {item.icon}
                  <span className="text-[10px] font-medium">{item.label}</span>
                  {activeTab === item.id && (
                    <span
                      className="absolute -top-2 left-1/2 -translate-x-1/2 w-5 h-0.5 rounded-full"
                      style={{ background: "#f05a6e" }}
                    />
                  )}
                </button>
                {/* Long press / tap-hold to edit label */}
                <button
                  onClick={() => setEditingNav(item)}
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-gray-100 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                >
                  <Pencil size={9} />
                </button>
              </div>
            ))}
          </div>

          {/* + Button */}
          <button
            onClick={() => setShowAddCourse(true)}
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg ml-2 active:scale-95 transition-transform"
            style={{ background: "linear-gradient(135deg, #f7706a 0%, #f04b5e 100%)" }}
          >
            <Plus size={24} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* ── Modals ── */}
      {showAddCourse && (
        <AddCourseModal onAdd={handleAddCourse} onClose={() => setShowAddCourse(false)} />
      )}
      {editingNav && (
        <EditNavModal item={editingNav} onSave={handleSaveNav} onClose={() => setEditingNav(null)} />
      )}
    </div>
  );
}
