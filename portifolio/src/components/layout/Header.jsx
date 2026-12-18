import React, { useState } from 'react';
import s from '../../App.module.css';
import styles from './Header.module.css';

export default function Header({ name, t, language, loading, failed, onToggle }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const isPortuguese = language === 'pt';

  return (
    <header className={s.header}>
      <div className={s.headerInner + ' ' + styles.inner}>
        <a className={s.brand} href="#inicio" onClick={() => setMenuOpen(false)}>
          {name}<span> / {t.portfolio}</span>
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
          aria-label={t.navigation}
          className={menuOpen ? s.open : ''}
        >
          {Object.entries(t.sections).map(([id, title]) => (
            <a key={id} href={'#' + id} onClick={() => setMenuOpen(false)}>
              {title}
            </a>
          ))}
        </nav>
        <button
          type="button"
          className={styles.language}
          disabled={loading || failed}
          aria-busy={loading}
          onClick={onToggle}
          aria-label={isPortuguese ? 'Mudar para inglês (English)' : 'Switch to Portuguese (Português)'}
        >
          {loading ? '…' : (
            <span lang={isPortuguese ? 'en' : 'pt-BR'}>
              {isPortuguese ? 'English' : 'Português'}
            </span>
          )}
        </button>
      </div>
      {failed && (
        <div role="alert" className={s.main}>
          {isPortuguese
            ? 'Não foi possível mudar o idioma. '
            : 'Could not switch languages. '}
          <button type="button" onClick={() => window.location.reload()}>
            {isPortuguese ? 'Recarregar página' : 'Reload page'}
          </button>
        </div>
      )}
    </header>
  );
}
