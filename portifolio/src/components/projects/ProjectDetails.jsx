import React, { useEffect, useRef } from 'react';
import Tags from './Tags';
import s from '../../App.module.css';

export default function ProjectDetails({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      className={s.dialog}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        autoFocus
        className={s.close}
        onClick={onClose}
        aria-label="Fechar detalhes"
      >
        ×
      </button>
      <img src={project.image} alt={`Prévia de ${project.title}`} />
      <div className={s.dialogBody}>
        <small>{project.category}</small>
        <h2 id="project-title">{project.title}</h2>
        <p>{project.details}</p>
        <h3>O que aprendi</h3>
        <p>{project.learning}</p>
        <Tags items={project.tech} />
        <div className={s.links}>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer">Repositório</a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">Demonstração</a>
          )}
        </div>
      </div>
    </dialog>
  );
}
