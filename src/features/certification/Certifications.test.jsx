import { act, render } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { DataContext } from '../../context/DataContext';
import { LanguageProvider } from '../../context/LanguageContext';
import Certifications from './Certifications';

const courses = Array.from({ length: 40 }, (_, i) => ({ title: `Course ${i}`, image: `images/${i}.webp` }));

describe('Certifications', () => {
  afterEach(() => vi.useRealTimers());

  it('reveals a long list within one second', () => {
    vi.useFakeTimers();
    const { container } = render(
      <HelmetProvider>
        <LanguageProvider>
          <DataContext.Provider value={{ certificationCourses: courses }}>
            <Certifications />
          </DataContext.Provider>
        </LanguageProvider>
      </HelmetProvider>,
    );

    // 700 ms for the stagger leaves 300 ms for the CSS fade itself.
    act(() => vi.advanceTimersByTime(700));

    expect(container.querySelectorAll('.certification-courses > .opacity-100')).toHaveLength(40);
    expect(container.querySelectorAll('.certification-courses > .duration-300')).toHaveLength(40);
  });
});
