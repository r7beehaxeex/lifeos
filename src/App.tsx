import { useEffect, useMemo, useState } from "react";
import {
  Activity, ArrowUpRight, CalendarDays, Check, CheckCircle2, Circle,
  Command, FileText, Flag, LayoutDashboard, ListTodo, Menu, Moon,
  Plus, Search, Sparkles, Sun, Target, Trash2, X
} from "lucide-react";

type Task = { id: string; title: string; done: boolean; priority: "Low" | "Medium" | "High"; date: string };
type Note = { id: string; title: string; body: string; color: string; updated: string };
type Goal = { id: string; title: string; progress: number; category: string };

const starterTasks: Task[] = [
  { id: "t1", title: "Plan the week and set priorities", done: false, priority: "High", date: "Today" },
  { id: "t2", title: "Review project notes", done: false, priority: "Medium", date: "Today" },
  { id: "t3", title: "Read for 20 minutes", done: true, priority: "Low", date: "Today" },
  { id: "t4", title: "Organize workspace", done: false, priority: "Low", date: "Tomorrow" },
];
const starterNotes: Note[] = [
  { id: "n1", title: "Ideas worth exploring", body: "Capture ideas quickly. Revisit them every Friday and turn the best ones into small experiments.", color: "lavender", updated: "Updated today" },
  { id: "n2", title: "Weekly reflection", body: "What went well this week? What felt difficult? What is one thing I can improve next week?", color: "mint", updated: "Updated yesterday" },
  { id: "n3", title: "Reading list", body: "Deep Work · Atomic Habits · The Design of Everyday Things", color: "peach", updated: "Updated 2 days ago" },
];
const starterGoals: Goal[] = [
  { id: "g1", title: "Build a consistent learning habit", progress: 65, category: "Personal growth" },
  { id: "g2", title: "Ship my first open-source project", progress: 40, category: "Projects" },
  { id: "g3", title: "Read 12 books this year", progress: 25, category: "Learning" },
];

function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try { const saved = localStorage.getItem(key); return saved ? JSON.parse(saved) as T : initial; }
    catch { return initial; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]);
  return [value, setValue] as const;
}

export default function App() {
  const [tasks, setTasks] = useStoredState<Task[]>("lifeos-tasks", starterTasks);
  const [notes, setNotes] = useStoredState<Note[]>("lifeos-notes", starterNotes);
  const [goals, setGoals] = useStoredState<Goal[]>("lifeos-goals", starterGoals);
  const [active, setActive] = useState("Overview");
  const [query, setQuery] = useState("");
  const [dark, setDark] = useStoredState("lifeos-dark", true);
  const [taskModal, setTaskModal] = useState(false);
  const [noteModal, setNoteModal] = useState(false);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskPriority, setTaskPriority] = useState<Task["priority"]>("Medium");
  const [noteTitle, setNoteTitle] = useState("");
  const [noteBody, setNoteBody] = useState("");
  const [mobileMenu, setMobileMenu] = useState(false);

  const completed = tasks.filter(t => t.done).length;
  const visibleTasks = useMemo(() => tasks.filter(t => t.title.toLowerCase().includes(query.toLowerCase())), [tasks, query]);
  const todayTasks = visibleTasks.filter(t => t.date === "Today");
  const dateLabel = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date());

  function addTask(e: React.FormEvent) {
    e.preventDefault();
    if (!taskTitle.trim()) return;
    setTasks([{ id: crypto.randomUUID(), title: taskTitle.trim(), done: false, priority: taskPriority, date: "Today" }, ...tasks]);
    setTaskTitle(""); setTaskModal(false);
  }
  function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!noteTitle.trim()) return;
    setNotes([{ id: crypto.randomUUID(), title: noteTitle.trim(), body: noteBody.trim(), color: ["lavender", "mint", "peach"][notes.length % 3], updated: "Updated just now" }, ...notes]);
    setNoteTitle(""); setNoteBody(""); setNoteModal(false);
  }
  function toggleTask(id: string) { setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t)); }
  function deleteTask(id: string) { setTasks(tasks.filter(t => t.id !== id)); }
  function deleteNote(id: string) { setNotes(notes.filter(n => n.id !== id)); }
  function resetDemo() { setTasks(starterTasks); setNotes(starterNotes); setGoals(starterGoals); }

  const nav = [
    { label: "Overview", icon: LayoutDashboard },
    { label: "My tasks", icon: ListTodo },
    { label: "Notes", icon: FileText },
    { label: "Goals", icon: Target },
    { label: "Activity", icon: Activity },
  ];

  return (
    <div className={dark ? "app dark" : "app light"}>
      <aside className={`sidebar ${mobileMenu ? "open" : ""}`}>
        <div className="brand"><div className="brand-mark"><Sparkles size={19} /></div><span>life<span className="brand-light">OS</span></span><button className="close-menu" onClick={() => setMobileMenu(false)}><X size={18}/></button></div>
        <div className="workspace-label">WORKSPACE <button title="Workspace options"><Command size={13}/></button></div>
        <nav>{nav.map(item => <button key={item.label} className={`nav-item ${active === item.label ? "active" : ""}`} onClick={() => { setActive(item.label); setMobileMenu(false); }}><item.icon size={18}/><span>{item.label}</span>{item.label === "My tasks" && <span className="nav-count">{tasks.filter(t => !t.done).length}</span>}</button>)}</nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Sparkles size={16}/></div><strong>A little more clarity.</strong><p>Make space for what matters today.</p><button onClick={() => setActive("Goals")}>Explore your goals <ArrowUpRight size={14}/></button></div>
          <div className="profile"><div className="avatar">R</div><div className="profile-copy"><strong>Rabeeh's space</strong><span>Personal workspace</span></div><button title="Reset demo data" onClick={resetDemo}><Command size={16}/></button></div>
        </div>
      </aside>
      {mobileMenu && <div className="overlay" onClick={() => setMobileMenu(false)} />}
      <main className="main">
        <header className="topbar"><button className="mobile-menu" onClick={() => setMobileMenu(true)}><Menu size={20}/></button><div className="breadcrumbs"><span>Workspace</span><span className="crumb-slash">/</span><strong>{active}</strong></div><div className="top-actions"><label className="search-box"><Search size={16}/><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search your workspace..." /><kbd>⌘ K</kbd></label><button className="icon-button" title="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button><div className="avatar small">R</div></div></header>
        <div className="content">
          <div className="welcome-row"><div><div className="eyebrow"><span className="status-dot"/> YOUR SPACE, YOUR PACE</div><h1>{active === "Overview" ? "Good afternoon, Rabeeh" : active}<span className="wave">✦</span></h1><p className="subtitle">{active === "Overview" ? "A fresh page. A clear mind. Let's make today count." : "A little progress, every day, adds up."}</p></div><div className="date-pill"><CalendarDays size={16}/>{dateLabel}</div></div>
          {active === "Overview" && <>
            <section className="stats-grid">
              <div className="stat-card"><div className="stat-top"><span>Tasks completed</span><div className="stat-icon purple"><CheckCircle2 size={18}/></div></div><div className="stat-number">{completed}<span> / {tasks.length}</span></div><div className="stat-foot"><div className="mini-progress"><span style={{width: `${tasks.length ? completed/tasks.length*100 : 0}%`}}/></div><span>{tasks.length ? Math.round(completed/tasks.length*100) : 0}% done</span></div></div>
              <div className="stat-card"><div className="stat-top"><span>Active goals</span><div className="stat-icon blue"><Flag size={18}/></div></div><div className="stat-number">{goals.length}<span> in progress</span></div><div className="stat-foot"><span className="foot-muted">Keep your bigger picture close</span></div></div>
              <div className="stat-card"><div className="stat-top"><span>Notes captured</span><div className="stat-icon green"><FileText size={18}/></div></div><div className="stat-number">{notes.length}<span> ideas saved</span></div><div className="stat-foot"><span className="foot-muted">Your thoughts, all in one place</span></div></div>
            </section>
            <div className="section-grid">
              <section className="panel tasks-panel"><div className="panel-heading"><div><h2>Today's focus</h2><p>Small steps make meaningful progress.</p></div><button className="text-button" onClick={() => setActive("My tasks")}>View all <ArrowUpRight size={15}/></button></div><div className="task-list">{todayTasks.slice(0,5).map(task => <TaskRow key={task.id} task={task} toggle={toggleTask} remove={deleteTask}/>)}{todayTasks.length === 0 && <div className="empty"><CheckCircle2 size={24}/><strong>You're all caught up.</strong><span>Add a task to keep momentum.</span></div>}</div><button className="add-inline" onClick={() => setTaskModal(true)}><Plus size={16}/> Add a task</button></section>
              <section className="panel goals-panel"><div className="panel-heading"><div><h2>Goals in motion</h2><p>Keep your bigger picture close.</p></div><button className="icon-button subtle" onClick={() => setActive("Goals")}><ArrowUpRight size={17}/></button></div><div className="goal-list">{goals.slice(0,3).map(goal => <div className="goal-item" key={goal.id}><div className="goal-meta"><div><span className="goal-category">{goal.category}</span><strong>{goal.title}</strong></div><span className="goal-percent">{goal.progress}%</span></div><div className="goal-bar"><span style={{width: `${goal.progress}%`}}/></div></div>)}</div><button className="add-inline" onClick={() => setActive("Goals")}><Target size={16}/> View all goals</button></section>
            </div>
            <section className="panel notes-panel"><div className="panel-heading"><div><h2>Recent notes</h2><p>Thoughts worth keeping.</p></div><button className="text-button" onClick={() => setActive("Notes")}>All notes <ArrowUpRight size={15}/></button></div><div className="notes-grid">{notes.slice(0,3).map(note => <NoteCard key={note.id} note={note} remove={deleteNote}/>)}</div><button className="add-inline" onClick={() => setNoteModal(true)}><Plus size={16}/> Create a note</button></section>
            <div className="quote-banner"><div className="quote-spark"><Sparkles size={20}/></div><div><strong>Focus on progress, not perfection.</strong><p>You don't have to do everything today. Just the next right thing.</p></div><span className="quote-decoration">✳</span></div>
          </>}
          {active === "My tasks" && <section className="panel full-panel"><div className="panel-heading"><div><h2>All tasks</h2><p>Keep track of the things you want to get done.</p></div><button className="primary-button" onClick={() => setTaskModal(true)}><Plus size={16}/> New task</button></div><div className="task-list">{visibleTasks.map(task => <TaskRow key={task.id} task={task} toggle={toggleTask} remove={deleteTask}/>)}{visibleTasks.length === 0 && <div className="empty">No tasks found. Try another search or add a task.</div>}</div></section>}
          {active === "Notes" && <section className="panel full-panel"><div className="panel-heading"><div><h2>Your notes</h2><p>Ideas, reflections, and things to remember.</p></div><button className="primary-button" onClick={() => setNoteModal(true)}><Plus size={16}/> New note</button></div><div className="notes-grid">{notes.filter(n => (n.title+n.body).toLowerCase().includes(query.toLowerCase())).map(note => <NoteCard key={note.id} note={note} remove={deleteNote}/>)}</div></section>}
          {active === "Goals" && <section className="panel full-panel"><div className="panel-heading"><div><h2>Your goals</h2><p>Progress is built one small action at a time.</p></div></div>{goals.map(goal => <div className="goal-item goal-full" key={goal.id}><div className="goal-meta"><div><span className="goal-category">{goal.category}</span><strong>{goal.title}</strong></div><span className="goal-percent">{goal.progress}%</span></div><div className="goal-bar"><span style={{width: `${goal.progress}%`}}/></div><input aria-label={`Progress for ${goal.title}`} type="range" min="0" max="100" value={goal.progress} onChange={e => setGoals(goals.map(g => g.id === goal.id ? {...g, progress: Number(e.target.value)} : g))}/></div>)}</section>}
          {active === "Activity" && <section className="panel full-panel"><div className="panel-heading"><div><h2>Your activity</h2><p>A quick snapshot of what's happening in your workspace.</p></div></div><div className="activity-list"><div><CheckCircle2/><strong>{completed} tasks completed</strong><span>You're building momentum.</span></div><div><FileText/><strong>{notes.length} notes saved</strong><span>Your ideas have a home.</span></div><div><Target/><strong>{goals.length} goals underway</strong><span>Keep moving at your own pace.</span></div></div></section>}
          <footer>Made for a more intentional day <span>·</span> LifeOS <span className="footer-heart">✦</span></footer>
        </div>
      </main>
      {taskModal && <Modal title="Add a task" close={() => setTaskModal(false)}><form onSubmit={addTask}><label>Task name<input autoFocus value={taskTitle} onChange={e => setTaskTitle(e.target.value)} placeholder="What would you like to do?" required/></label><label>Priority<select value={taskPriority} onChange={e => setTaskPriority(e.target.value as Task["priority"])}><option>Low</option><option>Medium</option><option>High</option></select></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setTaskModal(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={16}/> Add task</button></div></form></Modal>}
      {noteModal && <Modal title="Create a note" close={() => setNoteModal(false)}><form onSubmit={addNote}><label>Title<input autoFocus value={noteTitle} onChange={e => setNoteTitle(e.target.value)} placeholder="Give your note a title" required/></label><label>Note<textarea rows={5} value={noteBody} onChange={e => setNoteBody(e.target.value)} placeholder="Start writing..."/></label><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setNoteModal(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={16}/> Save note</button></div></form></Modal>}
    </div>
  );
}

function TaskRow({ task, toggle, remove }: { task: Task; toggle: (id: string) => void; remove: (id: string) => void }) {
  return <div className={`task-row ${task.done ? "task-done" : ""}`}><button className="task-check" aria-label={task.done ? "Mark incomplete" : "Complete task"} onClick={() => toggle(task.id)}>{task.done ? <Check size={13}/> : <Circle size={17}/>}</button><span className="task-title">{task.title}</span><span className={`priority ${task.priority.toLowerCase()}`}><i/>{task.priority}</span><span className="task-date">{task.date}</span><button className="delete-button" aria-label="Delete task" onClick={() => remove(task.id)}><Trash2 size={15}/></button></div>;
}
function NoteCard({ note, remove }: { note: Note; remove: (id: string) => void }) {
  return <article className={`note-card ${note.color}`}><div className="note-top"><div className="note-icon"><FileText size={17}/></div><button className="delete-button" aria-label="Delete note" onClick={() => remove(note.id)}><Trash2 size={15}/></button></div><h3>{note.title}</h3><p>{note.body || "A blank page for your next idea."}</p><span className="note-updated">{note.updated}</span></article>;
}
function Modal({ title, close, children }: { title: string; close: () => void; children: React.ReactNode }) {
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && close()}><div className="modal"><div className="modal-heading"><h2>{title}</h2><button className="icon-button" onClick={close}><X size={18}/></button></div>{children}</div></div>;
}
