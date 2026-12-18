import React from 'react';

import Header from './components/layout/Header';
import Footer from './components/layout/Footer';

import Intro from './sections/Intro';
import About from './sections/About';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Contact from './sections/Contact';

import { profile, projects, skills } from './data';
import s from './App.module.css';

export default function App() {
  return (
    <>
      <a className={s.skip} href="#conteudo">
        Pular para o conteúdo
      </a>

      <Header name={profile.name} />

      <main id="conteudo" className={s.main}>
        <Intro profile={profile} />
        <About profile={profile} />
        <Projects projects={projects} />
        <Skills skills={skills} />
        <Contact profile={profile} />
      </main>

      <Footer name={profile.name} />
    </>
  );
}