import React from 'react';
import Tags from './Tags';
import s from '../../App.module.css';

export default function ProjectCard({ project, onSelect }) {
  return (
    <article className={s.card}>
      <img src={project.image} alt={`Prévia de ${project.title}`} />
      <div className={s.cardBody}>
        <small>{project.category}</small>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <Tags items={project.tech} />
        <button type="button" onClick={() => onSelect(project)}>
          Ver detalhes
        </button>
      </div>
    </article>
  );
}
