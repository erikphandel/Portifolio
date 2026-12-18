import React, { useState } from 'react';
import s from '../../App.module.css';

const sections = [
  ['sobre', 'Sobre mim'],
  ['projetos', 'Projetos'],
  ['habilidades', 'Habilidades'],
  ['contato', 'Contato'],
];

export default function Header({ name }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={s.header}>
      <div className={s.headerInner}>
        <a className={s.brand} href="#inicio" onClick={() => setMenuOpen(false)}>
          {name}<span> / Portfólio</span>
        </a>
        <button
          type="button"
          className={s.menuButton}
          onClick={() => setMenuOpen(open => !open)}
          aria-expanded={menuOpen}
          aria-controls="navigation"
        >
          Menu
        </button>
        <nav
          id="navigation"
          aria-label="Navegação principal"
          className={menuOpen ? s.open : ''}
        >
          {sections.map(([id, title]) => (
            <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>
              {title}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
