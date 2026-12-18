import React, { useState } from 'react';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectDetails from '../components/projects/ProjectDetails';
import s from '../App.module.css';

export default function Projects({ projects }) {
  const [filter, setFilter] = useState('Todos');
  const [selected, setSelected] = useState(null);
  const categories = ['Todos', ...new Set(projects.map(project => project.category))];
  const visibleProjects = projects.filter(
    project => filter === 'Todos' || project.category === filter
  );

  return (
    <section id="projetos" className={s.section}>
      <h2>Projetos</h2>
      <p className={s.sectionText}>Trabalhos desenvolvidos durante meus estudos.</p>
      <div className={s.filters} role="group" aria-label="Filtrar projetos">
        {categories.map(category => (
          <button
            type="button"
            key={category}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {category}
          </button>
        ))}
      </div>
      <div className={s.projectGrid}>
        {visibleProjects.map(project => (
          <ProjectCard key={project.id} project={project} onSelect={setSelected} />
        ))}
      </div>
      {selected && (
        <ProjectDetails project={selected} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
