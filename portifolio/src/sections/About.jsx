import React from 'react';
import s from '../App.module.css';

export default function About({ profile, t }) {
  return (
    <section id="sobre" className={s.section}>
      <h2>{t.sections.sobre}</h2>
      <div className={s.about}>
        <div className={s.photo}>
          {profile.photo ? (
            <img src={profile.photo} alt={`${t.photo} ${profile.name}`} />
          ) : (
            <span>{profile.initials}</span>
          )}
        </div>
        <div>
          <p>{t.about}</p>
          <p className={s.location}>{t.location}</p>
        </div>
      </div>
    </section>
  );
}
