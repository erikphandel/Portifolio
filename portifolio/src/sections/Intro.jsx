import React from 'react';
import s from '../App.module.css';

export default function Intro({ profile }) {
  return (
    <section id="inicio" className={s.intro}>
      <p className={s.label}>PORTFÓLIO PESSOAL</p>
      <h1>Olá, eu sou {profile.name}.</h1>
      <p className={s.role}>{profile.role}</p>
      <p className={s.summary}>{profile.summary}</p>
    </section>
  );
}
