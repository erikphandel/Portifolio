import React, { useEffect, useRef } from 'react';
import Tags from './Tags';
import s from '../../App.module.css';

export default function ProjectDetails({ project, t, onClose }) {
  const text = t.projects[project.id];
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
        aria-label={t.close}
      >
        ×
      </button>
      <img src={project.image} alt={`${t.preview} ${text.title}`} />
      <div className={s.dialogBody}>
        <small>{t.categories[project.category]}</small>
        <h2 id="project-title">{text.title}</h2>
        <p>{text.details}</p>
        <h3>{t.learning}</h3>
        <p>{text.learning}</p>
        <Tags items={project.tech} />
        <div className={s.links}>
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noreferrer">{t.repository}</a>
          )}
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noreferrer">{t.demo}</a>
          )}
        </div>
      </div>
    </dialog>
  );
}
