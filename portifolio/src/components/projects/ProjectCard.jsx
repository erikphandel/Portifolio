import React from 'react';
import Tags from './Tags';
import s from '../../App.module.css';

export default function ProjectCard({ project, t, onSelect }) {
  const text = t.projects[project.id];
  return (
    <article className={s.card}>
      <img src={project.image} alt={`${t.preview} ${text.title}`} />
      <div className={s.cardBody}>
        <small>{t.categories[project.category]}</small>
        <h3>{text.title}</h3>
        <p>{text.description}</p>
        <Tags items={project.tech} />
        <button type="button" onClick={() => onSelect(project.id)}>
          {t.viewDetails}
        </button>
      </div>
    </article>
  );
}
