import * as React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Wordmark } from './Wordmark';
import { MenuIcon } from './Icons';
import { NAV, CTA } from '../content/site';
import type { NavItem } from '../content/site';

function isActive(item: NavItem, pathname: string): boolean {
  const paths = item.match ?? [item.to];
  return paths.some((p) => pathname === p || pathname.startsWith(`${p}/`));
}

function Chevron() {
  return (
    <svg className="chevron" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

/** Desktop disclosure menu: the label is a real link, the chevron button opens the submenu. */
function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = React.useState(false);
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const menuId = `nav-menu-${item.label.toLowerCase().replace(/\W+/g, '-')}`;

  React.useEffect(() => setOpen(false), [pathname]);

  React.useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [open]);

  const onBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setOpen(false);
  };

  return (
    <div className={`nav-item has-menu${open ? ' is-open' : ''}`} ref={wrapRef} onBlur={onBlur}>
      <Link
        to={item.to}
        className="nav-link"
        aria-current={pathname === item.to ? 'page' : undefined}
        data-active={isActive(item, pathname) ? 'true' : undefined}
      >
        {item.label}
      </Link>
      <button
        type="button"
        ref={buttonRef}
        className="nav-menu-toggle"
        aria-expanded={open ? 'true' : 'false'}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="visually-hidden">{item.label} pages</span>
        <Chevron />
      </button>
      <ul id={menuId} className="nav-menu" hidden={!open}>
        {(item.children ?? []).map((c, i) => {
          // The link is named by its label; the one-line description is its accessible description.
          const descId = c.description ? `${menuId}-d${i}` : undefined;
          return (
            <li key={c.to}>
              <Link
                to={c.to}
                className="nav-menu__link"
                aria-label={c.description ? c.label : undefined}
                aria-describedby={descId}
                onClick={() => setOpen(false)}
              >
                <span className="nav-menu__label">{c.label}</span>
                {c.description && <span className="nav-menu__desc" id={descId}>{c.description}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const panelId = 'mobile-nav';
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const close = () => setMenuOpen(false);
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => setMenuOpen(false), [pathname]);

  React.useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container header-inner">
        <Wordmark />
        <nav aria-label="Main" className="nav-desktop">
          {NAV.map((item) =>
            item.children ? (
              <NavDropdown key={item.to} item={item} pathname={pathname} />
            ) : (
              <div className="nav-item" key={item.to}>
                <NavLink
                  to={item.to}
                  className="nav-link"
                  data-active={isActive(item, pathname) ? 'true' : undefined}
                >
                  {item.label}
                </NavLink>
              </div>
            ),
          )}
          <Link to={CTA.to} className="btn btn-primary btn-header">
            {CTA.label}
          </Link>
        </nav>
        <button
          type="button"
          ref={toggleRef}
          aria-controls={panelId}
          aria-expanded={menuOpen ? 'true' : 'false'}
          onClick={() => setMenuOpen((p) => !p)}
          className="menu-toggle"
        >
          <span>Menu</span>
          <MenuIcon open={menuOpen} />
        </button>
      </div>
      {menuOpen && (
        <nav id={panelId} aria-label="Mobile" className="nav-mobile">
          <ul>
            {NAV.map((item) => (
              <li key={item.to}>
                <NavLink to={item.to} className="nav-link" onClick={close} end>
                  {item.label}
                </NavLink>
                {item.children && (
                  <ul className="nav-mobile__sub">
                    {item.children
                      .filter((c) => c.to !== item.to)
                      .map((c) => (
                        <li key={c.to}>
                          <Link to={c.to} className="nav-link nav-link--sub" onClick={close}>
                            {c.label}
                          </Link>
                        </li>
                      ))}
                  </ul>
                )}
              </li>
            ))}
            <li className="nav-mobile__cta">
              <Link to={CTA.to} className="btn btn-primary btn-block" onClick={close}>
                {CTA.label}
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
