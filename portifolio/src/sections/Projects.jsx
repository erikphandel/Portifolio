import React, { useState } from 'react';
import ProjectCard from '../components/projects/ProjectCard';
import ProjectDetails from '../components/projects/ProjectDetails';
import s from '../App.module.css';

export default function Projects({ projects, t }) {
  const [filter, setFilter] = useState('all');
  const [selectedId, setSelectedId] = useState(null);
  const categories = ['all', ...new Set(projects.map(project => project.category))];
  const selected = projects.find(project => project.id === selectedId);
  const visibleProjects = projects.filter(
    project => filter === 'all' || project.category === filter
  );

  return (
    <section id="projetos" className={s.section}>
      <h2>{t.sections.projetos}</h2>
      <p className={s.sectionText}>{t.projectIntro}</p>
      <div className={s.filters} role="group" aria-label={t.filter}>
        {categories.map(category => (
          <button
            type="button"
            key={category}
            aria-pressed={filter === category}
            onClick={() => setFilter(category)}
          >
            {t.categories[category]}
          </button>
        ))}
      </div>
      <div className={s.projectGrid}>
        {visibleProjects.map(project => (
          <ProjectCard key={project.id} project={project} t={t} onSelect={setSelectedId} />
        ))}
      </div>
      {selected && (
        <ProjectDetails project={selected} t={t} onClose={() => setSelectedId(null)} />
      )}
    </section>
  );
}
