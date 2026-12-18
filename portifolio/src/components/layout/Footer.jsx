import React from 'react';
import s from '../../App.module.css';

export default function Footer({ name }) {
  return (
    <footer className={s.footer}>
      <span>{new Date().getFullYear()} {name}</span>
      <a href="#inicio">Voltar ao início</a>
    </footer>
  );
}
