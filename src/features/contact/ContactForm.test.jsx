import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { HelmetProvider } from 'react-helmet-async';
import { Link, MemoryRouter } from 'react-router-dom';
import emailjs from 'emailjs-com';
import ContactForm from './ContactForm';
import { LanguageProvider } from '../../context/LanguageContext';

vi.mock('emailjs-com', () => ({ default: { send: vi.fn() } }));

beforeEach(() => {
  window.localStorage.clear();
  emailjs.send.mockReset().mockResolvedValue({});
  vi.stubEnv('VITE_EMAILJS_SERVICE_ID', 'service');
  vi.stubEnv('VITE_EMAILJS_TEMPLATE_ID', 'template');
  vi.stubEnv('VITE_EMAILJS_PUBLIC_KEY', 'key');
});

afterEach(() => vi.unstubAllEnvs());

const renderAt = (url) =>
  render(
    <HelmetProvider>
      <LanguageProvider>
        <MemoryRouter initialEntries={[url]}>
          <Link to="/contact">plain contact</Link>
          <ContactForm />
        </MemoryRouter>
      </LanguageProvider>
    </HelmetProvider>,
  );

const type = (label, value) => fireEvent.change(screen.getByLabelText(label), { target: { value } });

const send = (subject) => {
  type('Name', 'Ann');
  if (subject) type('Subject', subject);
  type('Email', 'ann@example.com');
  type('Message', 'Hello');
  fireEvent.click(screen.getByRole('button', { name: 'Send Message' }));
};

test.each([
  ['slide-builder', 'Slide Builder'],
  ['car-explorer', 'Car Explorer'],
  ['world-explorer', 'WorldExplorer'],
])('known app id %s prefills the subject and replaces the intro', (id, name) => {
  renderAt(`/contact?app=${id}`);

  expect(screen.getByRole('heading', { level: 1, name: `Question about ${name}` })).toBeInTheDocument();
  expect(screen.getByLabelText('Subject')).toHaveValue(`[${name}] `);
  expect(screen.queryByText(/QA support/i)).not.toBeInTheDocument();
});

test('shows the Polish question', () => {
  window.localStorage.setItem('portfolio-language', 'pl');
  renderAt('/contact?app=slide-builder');

  expect(screen.getByRole('heading', { level: 1, name: 'Pytanie o grę Slide Builder' })).toBeInTheDocument();
});

test.each(['/contact', '/contact?app=evil-name', '/contact?app=constructor', '/contact?app='])(
  '%s behaves like the plain contact page',
  (url) => {
    renderAt(url);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent("Let's talk quality");
    expect(screen.getByLabelText('Subject')).toHaveValue('');
    expect(screen.queryByText(/evil-name/)).not.toBeInTheDocument();
  },
);

test('sends the app name even when the subject is changed, then restores the prefix', async () => {
  renderAt('/contact?app=slide-builder');
  send('Something else');

  await waitFor(() => expect(screen.getByLabelText('Subject')).toHaveValue('[Slide Builder] '));
  const params = emailjs.send.mock.calls[0][2];
  expect(params.subject).toBe('Something else');
  expect(params.message).toBe('App: Slide Builder\n\nHello');
});

test('leaves the message untouched without an app', async () => {
  renderAt('/contact');
  send('Audit');

  await waitFor(() => expect(emailjs.send).toHaveBeenCalled());
  expect(emailjs.send.mock.calls[0][2].message).toBe('Hello');
});

test('drops the prefix when navigating to the plain contact page', () => {
  renderAt('/contact?app=slide-builder');
  fireEvent.click(screen.getByRole('link', { name: 'plain contact' }));

  expect(screen.getByLabelText('Subject')).toHaveValue('');
});
