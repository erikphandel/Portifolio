import React from 'react';
import s from '../App.module.css';

export default function About({ profile }) {
  return (
    <section id="sobre" className={s.section}>
      <h2>Sobre mim</h2>
      <div className={s.about}>
        <div className={s.photo}>
          {profile.photo ? (
            <img src={profile.photo} alt={`Foto de ${profile.name}`} />
          ) : (
            <span>{profile.initials}</span>
          )}
        </div>
        <div>
          <p>{profile.about}</p>
          <p className={s.location}>{profile.location}</p>
        </div>
      </div>
    </section>
  );
}
