import React from 'react';
import s from '../App.module.css';

export default function Skills({ t }) {
  return (
    <section id="habilidades" className={s.section}>
      <h2>{t.sections.habilidades}</h2>
      <p className={s.sectionText}>
        {t.skillIntro}
      </p>
      <ul className={s.skills}>
        {t.skills.map(skill => (
          <li key={skill.name}>
            <h3>{skill.name}</h3>
            <p>{skill.detail}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
