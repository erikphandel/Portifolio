import React, { useEffect } from 'react';
import useLanguage from './hooks/useLanguage';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

import Intro from './sections/Intro';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

import { profile, projects } from './data';
import s from './App.module.css';

export default function App() {
  const { language, t, loading, failed, toggleLanguage } = useLanguage();

  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en';
    if (!t) return;
    document.title = profile.name + ' | ' + t.portfolio;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = t.description;
  }, [language, t]);

  if (!t) {
    const pt = language === 'pt';
    return (
      <main className={s.main}>
        {failed ? (
          <div role="alert">
            <p>{pt ? 'Não foi possível carregar o idioma.' : 'Could not load the language.'}</p>
            <button type="button" onClick={() => window.location.reload()}>
              {pt ? 'Tentar novamente' : 'Try again'}
            </button>
          </div>
        ) : (
          <p role="status">{pt ? 'Carregando…' : 'Loading…'}</p>
        )}
      </main>
    );
  }

  return (
    <>
      <a className={s.skip} href="#conteudo">{t.skip}</a>
      <Header
        name={profile.name}
        t={t}
        language={language}
        loading={loading}
        failed={failed}
        onToggle={toggleLanguage}
      />
      <main id="conteudo" className={s.main}>
        <Intro profile={profile} t={t} />
        <About profile={profile} t={t} />
        <Projects projects={projects} t={t} />
        <Skills t={t} />
        <Contact profile={profile} t={t} />
      </main>
      <Footer name={profile.name} t={t} />
    </>
  );
}
