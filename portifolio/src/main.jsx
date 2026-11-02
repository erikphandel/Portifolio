import React, { useState, useRef, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { profile, projects, skills } from './data';
import s from './App.module.css';

function ProjectDetails({ project, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    // O dialog nativo mantém o foco dentro dos detalhes e permite fechar com Esc.
    ref.current.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous };
  }, []);

  return (
    <dialog
      ref={ref}
      className={s.dialog}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={e => {
        if (e.target === ref.current)
          onClose()
      }}>
      <button
        autoFocus
        className={s.close}
        onClick={onClose}
        aria-label="Fechar detalhes">×
      </button>
      <img src={project.image} alt={`Imagem ilustrativa de ${project.title}`} />
      <div
        className={s.dialogBody}>
        <small>Projeto de exemplo</small>
        <h2 id="project-title">{project.title}</h2>
        <p>{project.details}</p>
        <h3>O que aprendi</h3>
        <p>{project.learning}</p>
        <Tags items={project.tech} />
        <div className={s.links}>
          {project.repo
            ? <a href={project.repo} target="_blank" rel="noreferrer">Repositório</a>
            : <span>Repositório a preencher</span>}
          {project.demo
            ? <a href={project.demo} target="_blank" rel="noreferrer">Demonstração</a>
            : <span>Demonstração a preencher</span>}
        </div>
      </div>
    </dialog>
  );
}

function Tags({ items }) {
  return (
    <ul className={s.tags}>
      {items.map(item => <li key={item}>{item}</li>)}
    </ul>);
}

function ProjectCard({ project, onSelect }) {
  return (
    <article className={s.card}>
      <img src={project.image} alt={`Exemplo ilustrativo de ${project.title}`} />
      <div className={s.cardBody}>
        <small>Projeto de exemplo</small>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <Tags items={project.tech} />
        <button onClick={() => onSelect(project)}>Ver detalhes</button>
      </div>
    </article>);
}
function App() {
  const [selected, setSelected] = useState(null);
  const [filter, setFilter] = useState('Todos');
  const [menu, setMenu] = useState(false);
  const sections = [
    ['sobre', 'Sobre mim'],
    ['projetos', 'Projetos'],
    ['habilidades', 'Habilidades'],
    ['contato', 'Contato']
  ];
  return (
    <>
      <a className={s.skip} href="#conteudo">Pular para o conteúdo</a>
      <header className={s.header}><div className={s.headerInner}><a className={s.brand} href="#inicio">{profile.name}<span> / Portfólio</span></a><button className={s.menuButton} onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="navigation">Menu</button><nav id="navigation" aria-label="Navegação principal" className={menu ? s.open : ''}>{sections.map(([id, title]) => <a key={id} href={'#' + id} onClick={() => setMenu(false)}>{title}</a>)}</nav></div></header>
      <main id="conteudo" className={s.main}>
        <section id="inicio" className={s.intro}>
          <p className={s.label}>PORTFÓLIO PESSOAL</p>
          <h1>Olá, eu sou {profile.name}.</h1>
          <p className={s.role}>{profile.role}</p>
          <p className={s.summary}>{profile.summary}</p>
        </section>
        <section id="sobre" className={s.section}>
          <h2>Sobre mim</h2>
          <div className={s.about}>
            <div className={s.photo}>
              {profile.photo ? <img src={profile.photo}
                alt={`Foto de ${profile.name}`} />
                : <>
                  <svg viewBox="0 0 100 100" width="88" height="88" aria-hidden="true">
                    <circle cx="50" cy="33" r="17" /><path d="M18 90v-8a32 32 0 0 1 64 0v8" />
                  </svg>
                  <span>Sua foto</span></>}
            </div>
            <div>
              <p>{profile.about}</p>
              <p className={s.location}>{profile.location}</p>
            </div>
          </div>
        </section>
        <section id="projetos" className={s.section}>
          <h2>Projetos</h2>
          <p className={s.sectionText}>Trabalhos desenvolvidos durante meus estudos.</p>
          <div className={s.filters} aria-label="Filtrar projetos">
            {['Todos', ...new Set(projects.map(p => p.category))].map(category => (
              <button
                key={category}
                aria-pressed={filter === category}
                onClick={() => setFilter(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className={s.projectGrid}>
            {projects.filter(p => filter === 'Todos' || p.category === filter).map(project => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelected}
              />
            ))}
          </div>
          <p className={s.note}>Os projetos acima são exemplos. Substitua pelos trabalhos do seu curso.</p>
        </section>
        <section id="habilidades" className={s.section}>
          <h2>Habilidades</h2>
          <p className={s.sectionText}>Tecnologias e conhecimentos que utilizo nos projetos.</p>
          <ul className={s.skills}>
            {skills.map(skill => (
              <li key={skill.name}>
                <h3>{skill.name}</h3>
                <p>{skill.detail}</p>
              </li>
            ))}
          </ul>
          <p className={s.note}>Ajuste esta lista de acordo com seus conhecimentos.</p>
        </section>
        <section id="contato" className={s.section}>
          <h2>Contato</h2>
          <p className={s.sectionText}>Você pode entrar em contato comigo pelos canais abaixo.</p>
          <div className={s.contacts}>
            {[['E-mail', profile.email ? 'mailto:' + profile.email : ''], ['GitHub', profile.github], ['LinkedIn', profile.linkedin]].map(([name, url]) => (
              url ? (
                <a
                  key={name}
                  href={url}
                  target={name === 'E-mail' ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  {name}
                </a>
              ) : (
                <span key={name}>
                  {name}
                  <small>A preencher</small>
                </span>
              )
            ))}
          </div>
        </section>
      </main>
      <footer className={s.footer}>
        <span>{new Date().getFullYear()} {profile.name}
        </span>
        <a href="#inicio">Voltar ao início</a>
      </footer>
      {selected && <ProjectDetails project={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
createRoot(document.getElementById('root')).render(<App />);
