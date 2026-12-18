import React from 'react';
import s from '../App.module.css';

export default function Skills({ skills }) {
  return (
    <section id="habilidades" className={s.section}>
      <h2>Habilidades</h2>
      <p className={s.sectionText}>
        Tecnologias e conhecimentos que utilizo nos projetos.
      </p>
      <ul className={s.skills}>
        {skills.map(skill => (
          <li key={skill.name}>
            <h3>{skill.name}</h3>
            <p>{skill.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
