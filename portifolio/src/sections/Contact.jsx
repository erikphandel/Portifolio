import React from 'react';
import s from '../App.module.css';

export default function Contact({ profile }) {
  const channels = [
    { name: 'E-mail', url: profile.email && 'mailto:' + profile.email },
    { name: 'GitHub', url: profile.github },
    { name: 'LinkedIn', url: profile.linkedin },
  ];

  return (
    <section id="contato" className={s.section}>
      <h2>Contato</h2>
      <p className={s.sectionText}>
        Você pode entrar em contato comigo pelos canais abaixo.
      </p>
      <div className={s.contacts}>
        {channels.filter(channel => channel.url).map(({ name, url }) => (
          <a
            key={name}
            href={url}
            target={name === 'E-mail' ? undefined : '_blank'}
            rel="noreferrer"
          >
            {name}
          </a>
        ))}
      </div>
    </section>
  );
}
