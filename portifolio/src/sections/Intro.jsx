import React from 'react';
import s from '../App.module.css';

export default function Intro({ profile, t }) {
  return (
    <section id="inicio" className={s.intro}>
      <p className={s.label}>{t.intro}</p>
      <h1>{t.greeting} {profile.name}.</h1>
      <p className={s.role}>{t.role}</p>
      <p className={s.summary}>{t.summary}</p>
    </section>
  );
}
