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

/** How long the pointer must rest on a section before its menu opens, and how long a menu waits after the pointer leaves. */
export const HOVER_OPEN_MS = 120;
export const HOVER_CLOSE_MS = 250;
const OPEN_EVENT = 'bayes:nav-menu-open';

/**
 * Desktop disclosure menu: the label is a real link, the chevron button opens the submenu.
 * With a mouse the menu also opens on hover (after a short rest, so passing over the bar opens nothing) and closes
 * shortly after the pointer leaves. Touch and keyboard keep the click/Enter behaviour. A menu opened by a click
 * stays open until Escape, a click outside, or focus leaves it. Opening one menu closes the others.
 */
function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = React.useState(false);
  const wrapRef = React.useRef<HTMLDivElement>(null);
  const buttonRef = React.useRef<HTMLButtonElement>(null);
  const via = React.useRef<'hover' | 'click' | null>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = `nav-menu-${item.label.toLowerCase().replace(/\W+/g, '-')}`;

  const clearTimer = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const show = (how: 'hover' | 'click') => {
    via.current = how;
    setOpen(true);
    window.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: menuId }));
  };
  const hide = () => {
    clearTimer();
    via.current = null;
    setOpen(false);
  };

  React.useEffect(() => hide(), [pathname]);
  React.useEffect(() => clearTimer, []);

  React.useEffect(() => {
    const onOther = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== menuId) hide();
    };
    window.addEventListener(OPEN_EVENT, onOther);
    return () => window.removeEventListener(OPEN_EVENT, onOther);
  }, [menuId]);

  React.useEffect(() => {
    if (!open) return undefined;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        hide();
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) hide();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onPointer);
    };
  }, [open]);

  const onBlur = (e: React.FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null) && via.current !== 'hover') hide();
  };

  const onPointerEnter = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimer();
    if (!open) timer.current = setTimeout(() => show('hover'), HOVER_OPEN_MS);
  };
  const onPointerLeave = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    clearTimer();
    if (open && via.current === 'hover') timer.current = setTimeout(hide, HOVER_CLOSE_MS);
  };
  // A click on the chevron of a menu the mouse already opened keeps it open (and pinned) instead of closing it.
  const onToggle = () => {
    clearTimer();
    if (open && via.current === 'hover') via.current = 'click';
    else if (open) hide();
    else show('click');
  };

  return (
    <div className={`nav-item has-menu${open ? ' is-open' : ''}`} ref={wrapRef} onBlur={onBlur} onPointerEnter={onPointerEnter} onPointerLeave={onPointerLeave}>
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
        onClick={onToggle}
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
                onClick={hide}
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
