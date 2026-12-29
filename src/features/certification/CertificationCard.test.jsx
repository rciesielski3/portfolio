import { existsSync } from 'node:fs';
import { fireEvent, render, screen } from '@testing-library/react';
import courses from '../../../public/data/certifications.json';
import CertificationCard, { thumbnailFor } from './CertificationCard';

const course = { title: 'Sample', image: 'images/sample.webp' };

describe('CertificationCard', () => {
  beforeAll(() => {
    const modalRoot = document.createElement('div');
    modalRoot.id = 'modal-root';
    document.body.appendChild(modalRoot);
  });

  afterAll(() => document.getElementById('modal-root').remove());

  it('lazy-loads the thumbnail and keeps the full image for the preview', () => {
    render(<CertificationCard course={course} />);

    const thumbnail = screen.getByRole('img', { name: 'Sample' });
    expect(thumbnail.getAttribute('src')).toMatch(/images\/thumbs\/sample\.webp$/);
    expect(thumbnail.getAttribute('loading')).toBe('lazy');

    fireEvent.click(thumbnail);

    const sources = screen.getAllByRole('img', { name: 'Sample' }).map((img) => img.getAttribute('src'));
    expect(sources.some((src) => src.endsWith('images/sample.webp') && !src.includes('thumbs'))).toBe(true);
  });

  it('uses SVG images as they are', () => {
    expect(thumbnailFor('images/vector.svg')).toBe('images/vector.svg');
  });

  it('has a thumbnail on disk for every certificate (run `npm run thumbs`)', () => {
    const missing = courses.map((c) => thumbnailFor(c.image)).filter((path) => !existsSync(`public/${path}`));
    expect(missing).toEqual([]);
  });
});
