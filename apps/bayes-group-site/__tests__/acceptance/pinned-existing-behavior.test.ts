/**
 * @jest-environment jsdom
 */
import * as React from 'react';
import { render, cleanup } from '@testing-library/react';

const nodeUtil = require('util');
const g: any = globalThis as any;
if (typeof g.TextEncoder === 'undefined') g.TextEncoder = nodeUtil.TextEncoder;
if (typeof g.TextDecoder === 'undefined') g.TextDecoder = nodeUtil.TextDecoder;
g.scrollTo = jest.fn();
(window as any).scrollTo = jest.fn();
(Element.prototype as any).scrollIntoView = jest.fn();

const PhotoModule = require('../../src/components/Photo');
const Photo = PhotoModule.Photo || PhotoModule.default;

afterEach(() => cleanup());

function renderPhoto(props: Record<string, any>) {
  const { container } = render(React.createElement(Photo, props));
  const picture = container.querySelector('picture');
  if (!picture) throw new Error('Photo did not render a <picture>');
  const img = picture.querySelector('img');
  if (!img) throw new Error('Photo did not render an <img>');
  const sources = Array.from(picture.querySelectorAll('source'));
  return { container, picture, img, sources };
}

describe('Photo', () => {
  test('pinned: Photo renders src, 768w/1344w srcset, 1344x768 size, async decoding and alt', () => {
    const { img } = renderPhoto({ name: 'hero-boardroom', alt: 'A team meeting in a boardroom' });
    expect(img.getAttribute('src')).toBe('/images/hero-boardroom.jpg');
    expect(img.getAttribute('srcset')).toBe(
      '/images/hero-boardroom-768.jpg 768w, /images/hero-boardroom.jpg 1344w',
    );
    expect(img.getAttribute('width')).toBe('1344');
    expect(img.getAttribute('height')).toBe('768');
    expect(img.getAttribute('decoding')).toBe('async');
    expect(img.getAttribute('alt')).toBe('A team meeting in a boardroom');
  });

  test('pinned: Photo loads lazily by default and not lazily with priority', () => {
    const lazy = renderPhoto({ name: 'about-office', alt: 'An open office with desks' });
    expect(lazy.img.getAttribute('loading')).toBe('lazy');
    cleanup();
    const eager = renderPhoto({ name: 'hero-boardroom', alt: 'A team meeting in a boardroom', priority: true });
    expect(eager.img.getAttribute('loading')).toBeNull();
  });

  test('pinned: Photo sizes defaults to 100vw on img and source', () => {
    const { img, sources } = renderPhoto({ name: 'team-workshop', alt: 'People in a workshop' });
    expect(img.getAttribute('sizes')).toBe('100vw');
    expect(sources).toHaveLength(1);
    expect(sources[0].getAttribute('sizes')).toBe('100vw');
    expect(sources[0].getAttribute('srcset')).toBe(
      '/images/team-workshop-768.jpg 768w, /images/team-workshop.jpg 1344w',
    );
  });

  test('pinned: Photo passes custom sizes through and puts className on the picture', () => {
    const { picture, img, sources } = renderPhoto({
      name: 'smb-owner',
      alt: 'A business owner at work',
      sizes: '(min-width: 1024px) 50vw, 100vw',
      className: 'panel-photo',
    });
    expect(picture.getAttribute('class')).toBe('panel-photo');
    expect(img.getAttribute('class')).toBeNull();
    expect(img.getAttribute('sizes')).toBe('(min-width: 1024px) 50vw, 100vw');
    expect(sources[0].getAttribute('sizes')).toBe('(min-width: 1024px) 50vw, 100vw');
  });
});
