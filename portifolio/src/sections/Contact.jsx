import React from 'react';
import s from '../App.module.css';

export default function Contact({ profile, t }) {
  const channels = [
    { name: t.email, url: profile.email && 'mailto:' + profile.email },
    { name: 'GitHub', url: profile.github },
    { name: 'LinkedIn', url: profile.linkedin },
  ];

  return (
    <section id="contato" className={s.section}>
      <h2>{t.sections.contato}</h2>
      <p className={s.sectionText}>
        {t.contactIntro}
      </p>
      <div className={s.contacts}>
        {channels.filter(channel => channel.url).map(({ name, url }) => (
          <a
            key={name}
            href={url}
            target={url.startsWith('mailto:') ? undefined : '_blank'}
            rel="noreferrer"
          >
            {name}
          </a>
        ))}
      </div>
    </section>
  );
}
