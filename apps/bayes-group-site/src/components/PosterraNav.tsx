import * as React from 'react';
import { NavLink } from 'react-router-dom';
import { SUBPAGES } from '../content/posterra';

/** Section tabs across the three Posterra pages, shown in each page's hero. */
export default function PosterraNav() {
  return (
    <nav aria-label="Posterra pages" className="posterra-nav">
      <ul>
        {SUBPAGES.map((p) => (
          <li key={p.to}>
            <NavLink to={p.to} end className="posterra-nav__link">
              {p.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
