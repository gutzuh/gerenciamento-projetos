import { useEffect, useState } from "react";
import { Activity, Bell, CalendarDays, Check, ChevronDown, CircleHelp, LayoutDashboard, MoreHorizontal, Plus, Search, Settings2, SlidersHorizontal, Sparkles, Users } from "lucide-react";

type Task = { title: string; tag: string; color: string; due?: string; initials: string; avatar: string };
type BoardColumn = { title: string; tasks: Task[] };

const initialColumns: BoardColumn[] = [
  { title: "A fazer", tasks: [
    { title: "Mapear jornada de onboarding", tag: "Pesquisa", color: "violet", due: "Hoje", initials: "ML", avatar: "lilac" },
    { title: "Revisar métricas do produto", tag: "Produto", color: "blue", initials: "RC", avatar: "peach" },
  ] },
  { title: "Em andamento", tasks: [
    { title: "Criar protótipo do dashboard", tag: "Design", color: "pink", due: "18 jun", initials: "AM", avatar: "mint" },
    { title: "Definir estrutura da API", tag: "Engenharia", color: "green", initials: "JP", avatar: "blue" },
  ] },
  { title: "Em revisão", tasks: [
    { title: "Atualizar guia de identidade", tag: "Design", color: "pink", initials: "LS", avatar: "yellow" },
  ] },
  { title: "Concluído", tasks: [
    { title: "Kick-off do projeto", tag: "Planejamento", color: "orange", due: "11 jun", initials: "ML", avatar: "lilac" },
  ] },
];

const people = ["ML", "RC", "AM", "JP"];

export default function App() {
  const [columns, setColumns] = useState(initialColumns);
  const [apiStatus, setApiStatus] = useState("checando");

  useEffect(() => {
    fetch("/api/health")
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then(() => setApiStatus("conectada"))
      .catch(() => setApiStatus("offline"));
  }, []);

  function addTask(columnIndex: number) {
    const title = window.prompt("Nome da nova tarefa:");
    if (!title?.trim()) return;
    setColumns((current) => current.map((column, index) => index === columnIndex
      ? { ...column, tasks: [...column.tasks, { title: title.trim(), tag: "Nova tarefa", color: "blue", initials: "VO", avatar: "lilac" }] }
      : column));
  }

  const totalTasks = columns.reduce((total, column) => total + column.tasks.length, 0);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#inicio"><span className="brand-mark"><Sparkles size={17} /></span> orbit<span className="brand-dot">.</span></a>
        <button className="workspace-switch"><span className="workspace-icon">S</span><span className="workspace-copy"><b>Studio North</b><small>Workspace</small></span><ChevronDown size={16} /></button>
        <div className="nav-label">MENU</div>
        <nav className="main-nav">
          <a href="#overview"><LayoutDashboard size={18} /> Visão geral</a>
          <a className="active" href="#projetos"><Check size={18} /> Meus projetos <span className="nav-count">4</span></a>
          <a href="#atividade"><Activity size={18} /> Atividade</a>
          <a href="#equipe"><Users size={18} /> Equipe</a>
        </nav>
        <div className="nav-label projects-label">SEUS PROJETOS <button aria-label="Adicionar projeto"><Plus size={15} /></button></div>
        <div className="project-link"><i className="project-dot dot-purple" /> Website 2025 <span>8</span></div>
        <div className="project-link selected"><i className="project-dot dot-blue" /> Produto Mobile <span>6</span></div>
        <div className="project-link"><i className="project-dot dot-orange" /> Campanha Q3 <span>3</span></div>
        <div className="project-link"><i className="project-dot dot-green" /> Design System <span>12</span></div>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><span className="upgrade-icon"><Sparkles size={16} /></span><b>Trabalho em harmonia.</b><p>Junte seu time e tire as ideias do papel.</p><button>Convidar equipe <Plus size={14} /></button></div>
          <a className="bottom-link" href="#ajuda"><CircleHelp size={17} /> Central de ajuda</a>
          <a className="bottom-link" href="#config"><Settings2 size={17} /> Configurações</a>
          <div className="profile"><div className="avatar avatar-lilac">ML</div><div><b>Marina Lopes</b><small>Administração</small></div><MoreHorizontal size={18} /></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div className="breadcrumbs">Meus projetos <span>/</span> <b>Produto Mobile</b></div><div className="top-actions"><span className={`api-pill ${apiStatus}`}><i /> API {apiStatus}</span><button className="icon-button" aria-label="Buscar"><Search size={18} /></button><button className="icon-button notification" aria-label="Notificações"><Bell size={18} /><i /></button><div className="avatar avatar-lilac top-avatar">ML</div></div></header>
        <section className="project-heading"><div><div className="eyebrow"><span className="project-dot dot-blue" /> PROJETO</div><h1>Produto Mobile <button aria-label="Opções"><MoreHorizontal size={21} /></button></h1><p>Uma experiência mobile mais simples para o dia a dia.</p></div><div className="heading-actions"><div className="avatar-stack">{people.map((person, i) => <div key={person} className={`avatar avatar-${["lilac", "peach", "mint", "blue"][i]}`}>{person}</div>)}<button className="avatar invite-avatar" aria-label="Convidar pessoa"><Plus size={15} /></button></div><button className="share-button"><Users size={16} /> Compartilhar</button></div></section>
        <div className="project-tabs"><button className="tab-active"><LayoutDashboard size={16} /> Quadro</button><button><CalendarDays size={16} /> Calendário</button><button><Activity size={16} /> Atividade</button><button className="tab-add"><Plus size={16} /></button></div>
        <section className="board-toolbar"><div><h2>Quadro de tarefas</h2><span>{totalTasks} tarefas no projeto</span></div><div className="toolbar-actions"><button className="filter-button"><SlidersHorizontal size={16} /> Filtros <span className="filter-count">2</span></button><button className="sort-button">Mais recentes <ChevronDown size={15} /></button><button className="primary-button" onClick={() => addTask(0)}><Plus size={17} /> Nova tarefa</button></div></section>
        <section className="board" aria-label="Quadro Kanban">
          {columns.map((column, columnIndex) => <div className="board-column" key={column.title}>
            <div className="column-heading"><div><span className={`column-indicator indicator-${columnIndex}`} /><h3>{column.title}</h3><span className="task-count">{column.tasks.length}</span></div><button aria-label={`Opções ${column.title}`}><MoreHorizontal size={18} /></button></div>
            <div className="task-list">{column.tasks.map((task, index) => <article className="task-card" key={`${task.title}-${index}`}>
              <div className="task-top"><span className={`task-tag tag-${task.color}`}><i />{task.tag}</span><button aria-label="Opções da tarefa"><MoreHorizontal size={17} /></button></div>
              <h4>{task.title}</h4>
              <div className="task-meta">{task.due ? <span className="due-date"><CalendarDays size={14} />{task.due}</span> : <span /> }<div className={`avatar avatar-${task.avatar} task-avatar`}>{task.initials}</div></div>
            </article>)}</div>
            <button className="add-task" onClick={() => addTask(columnIndex)}><Plus size={16} /> Adicionar tarefa</button>
          </div>)}
        </section>
        <footer className="board-footer"><span><i className="footer-status" /> Todos os dados exibidos são de demonstração</span><button>Ver atividade recente <ChevronDown size={14} /></button></footer>
      </main>
    </div>
  );
}
