import * as React from 'react';
import { NavLink } from 'react-router-dom';
import { SUBPAGES } from '../content/posterra';

/**
 * Section tabs across the Posterra pages, shown in each page's hero.
 * On narrow phones the row scrolls sideways, so the current tab is scrolled into view (the row only, never the page).
 */
export default function PosterraNav() {
  const list = React.useRef<HTMLUListElement>(null);
  React.useEffect(() => {
    const ul = list.current;
    const current = ul?.querySelector<HTMLElement>('[aria-current="page"]');
    if (!ul || !current || ul.scrollWidth <= ul.clientWidth) return;
    ul.scrollLeft = Math.max(0, current.offsetLeft - (ul.clientWidth - current.offsetWidth) / 2);
  }, []);
  return (
    <nav aria-label="Posterra pages" className="posterra-nav">
      <ul ref={list}>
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
