import React from 'react';
import s from '../../App.module.css';

export default function Tags({ items }) {
  return (
    <ul className={s.tags}>
      {items.map(item => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}